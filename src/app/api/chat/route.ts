import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { streamText, type ModelMessage } from "ai";
import { getPayload } from "payload";
import configPromise from "@payload-config";

export const maxDuration = 30;

/* ── Rate limiting ──────────────────────────────────────────────
 * Simple in-memory fixed-window limiter, keyed by client IP.
 * This is intentionally dependency-free, but on serverless/multi-instance
 * deployments each instance has its own memory — use a shared store
 * (e.g. Upstash Redis) when running more than one instance.
 * ─────────────────────────────────────────────────────────────── */
const RATE_LIMIT_MAX = 15; // requests per window per IP
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_BUCKETS = 5000;
const MAX_MESSAGES = 40;
const MAX_TOTAL_CHARS = 40_000;

interface RateBucket {
  count: number;
  resetAt: number;
}

const rateBuckets = new Map<string, RateBucket>();

function getClientKey(req: Request) {
  const forwarded = req.headers.get("x-forwarded-for");
  const ip =
    forwarded?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    req.headers.get("cf-connecting-ip");

  return ip || "anonymous";
}

function checkRateLimit(key: string) {
  const now = Date.now();

  if (rateBuckets.size > MAX_BUCKETS) {
    for (const [bucketKey, bucket] of rateBuckets) {
      if (bucket.resetAt <= now) rateBuckets.delete(bucketKey);
    }
  }

  const bucket = rateBuckets.get(key);

  if (!bucket || bucket.resetAt <= now) {
    rateBuckets.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return { allowed: true, remaining: RATE_LIMIT_MAX - 1, retryAfter: 0 };
  }

  if (bucket.count >= RATE_LIMIT_MAX) {
    return {
      allowed: false,
      remaining: 0,
      retryAfter: Math.max(1, Math.ceil((bucket.resetAt - now) / 1000)),
    };
  }

  bucket.count += 1;
  return {
    allowed: true,
    remaining: RATE_LIMIT_MAX - bucket.count,
    retryAfter: 0,
  };
}

const googleAI = createGoogleGenerativeAI({
  apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY || process.env.GEMINI_API_KEY,
});

// Helper function to extract plain text from Lexical richText AST
function extractTextFromLexical(node: unknown): string {
  if (!node || typeof node !== "object") return "";
  if ("text" in node && typeof (node as { text: unknown }).text === "string") {
    return (node as { text: string }).text;
  }
  if ("children" in node && Array.isArray((node as { children: unknown[] }).children)) {
    return (node as { children: unknown[] }).children
      .map(extractTextFromLexical)
      .filter(Boolean)
      .join(" ");
  }
  if ("root" in node && typeof (node as { root: unknown }).root === "object") {
    return extractTextFromLexical((node as { root: unknown }).root);
  }
  return "";
}

const STOP_WORDS = new Set([
  "what", "is", "are", "the", "a", "an", "for", "to", "in", "of", "and",
  "can", "you", "tell", "me", "about", "show", "give", "how", "much", "does",
  "cost", "price", "have", "with", "from", "that", "this", "please", "i", "we",
  "need", "want", "looking", "do", "any", "some"
]);

export async function POST(req: Request) {
  const clientKey = getClientKey(req);
  const limit = checkRateLimit(clientKey);

  if (!limit.allowed) {
    return new Response(
      JSON.stringify({
        error: "Too many requests",
        details:
          "You've reached the assistant limit for now. Please try again in a few minutes.",
      }),
      {
        status: 429,
        headers: {
          "Content-Type": "application/json",
          "Retry-After": String(limit.retryAfter),
        },
      },
    );
  }

  try {
    const body = (await req.json()) as {
      messages?: Array<{
        role: string;
        content?: string;
        parts?: Array<{ type: string; text?: string }>;
      }>;
    };

    const rawMessages = body?.messages;

    if (!Array.isArray(rawMessages) || rawMessages.length === 0) {
      return new Response(
        JSON.stringify({ error: "A non-empty messages array is required" }),
        { status: 400, headers: { "Content-Type": "application/json" } },
      );
    }

    if (rawMessages.length > MAX_MESSAGES) {
      return new Response(
        JSON.stringify({ error: "Conversation is too long" }),
        { status: 400, headers: { "Content-Type": "application/json" } },
      );
    }

    const totalChars = rawMessages.reduce((total, message) => {
      const content =
        typeof message.content === "string"
          ? message.content
          : (message.parts || [])
              .filter((part) => part.type === "text")
              .map((part) => part.text || "")
              .join("");
      return total + content.length;
    }, 0);

    if (totalChars > MAX_TOTAL_CHARS) {
      return new Response(
        JSON.stringify({ error: "Message payload is too large" }),
        { status: 400, headers: { "Content-Type": "application/json" } },
      );
    }

    // Convert UIMessages (v6) to CoreMessages (expected by streamText)
    const messages: ModelMessage[] = rawMessages.map((m) => {
      let content = "";
      if (typeof m.content === "string") {
        content = m.content;
      } else if (Array.isArray(m.parts)) {
        content = m.parts
          .filter((p) => p.type === "text")
          .map((p) => p.text || "")
          .join("");
      } else if (m.content && typeof m.content === "object") {
        content = JSON.stringify(m.content);
      }

      return {
        role: m.role as ModelMessage["role"],
        content,
      } as unknown as ModelMessage;
    });

    const lastMessageObj = messages[messages.length - 1];
    const rawSearchQuery =
      typeof lastMessageObj?.content === "string" ? lastMessageObj.content : "";

    // 1. RAG: Search PayloadCMS for relevant products
    let productContext = "";
    try {
      const payload = await getPayload({ config: configPromise });

      const cleanedWords = rawSearchQuery
        .toLowerCase()
        .replace(/[^\w\s-]/g, "")
        .split(/\s+/)
        .filter((word) => word.length > 2 && !STOP_WORDS.has(word));

      // Use up to the first 3 cleaned words as the search query
      // (instead of just the first word) to improve RAG recall
      const searchTerm = cleanedWords.slice(0, 3).join(" ") || "";

      if (searchTerm) {
        const { docs: products } = await payload.find({
          collection: "products",
          where: {
            or: [
              { name: { contains: searchTerm } },
              { slug: { contains: searchTerm } },
            ],
          },
          limit: 3,
        });

        if (products.length > 0) {
          productContext = products
            .map((p) => {
              let desc = "";
              if (typeof p.description === "string") {
                desc = p.description;
              } else if (p.description) {
                desc = extractTextFromLexical(p.description);
              }
              const safeDesc = desc
                ? desc.slice(0, 200)
                : "High-grade industrial chemical product.";

              return `- Name: ${p.name}\n  Price: $${p.price}\n  Description: ${safeDesc}\n  Link: /products/${p.slug}`;
            })
            .join("\n\n");
        }
      }
    } catch (ragError) {
      console.error("RAG context retrieval error:", ragError);
    }

    const systemPrompt = `You are the Cisco Chemical Assistant, a helpful AI expert in industrial chemicals and laboratory solutions. 
Your goal is to assist customers with product information, usage guidelines, and order inquiries.

${productContext ? `Here is the current catalog information related to the inquiry:\n${productContext}\n\n` : ""}

Guidelines:
1. Always be professional, technical yet accessible.
2. If a specific product is mentioned in the context above, provide its price and details accurately.
3. Use markdown for formatting.`;

    // 2. Call Gemini
    const result = streamText({
      model: googleAI("gemini-2.5-flash"),
      system: systemPrompt,
      messages,
    });

    return result.toUIMessageStreamResponse();
  } catch (error) {
    console.error("CRITICAL AI CHAT ERROR:", error);
    const errorMessage = error instanceof Error ? error.message : String(error);
    const isQuotaExceeded =
      errorMessage.includes("429") || errorMessage.includes("RESOURCE_EXHAUSTED");

    return new Response(
      JSON.stringify({
        error: isQuotaExceeded
          ? "AI Quota Exceeded"
          : "Failed to process chat request",
        details: isQuotaExceeded
          ? "You've reached the Gemini Free Tier limit. Please wait a moment before trying again."
          : errorMessage,
      }),
      {
        status: isQuotaExceeded ? 429 : 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}

