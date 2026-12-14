"use server";

import configPromise from "@payload-config";
import { getPayload } from "payload";
import { redirect } from "next/navigation";
import { cookies, headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { Resend } from "resend";

export async function signUpAction(data: {
  email: string;
  password: string;
  name: string;
}) {
  const payload = await getPayload({ config: configPromise });

  try {
    // Check if user already exists
    const existingUser = await payload.find({
      collection: "users",
      where: {
        email: {
          equals: data.email,
        },
      },
    });

    if (existingUser.docs.length > 0) {
      return { error: "User already exists with this email" };
    }

    await payload.create({
      collection: "users",
      data: {
        email: data.email,
        password: data.password,
        name: data.name,
      },
    } as any); // eslint-disable-line @typescript-eslint/no-explicit-any

    // After sign up, log them in
    const result = await payload.login({
      collection: "users",
      data: {
        email: data.email,
        password: data.password,
      },
      // @ts-expect-error - Payload 3.0 type issues with server actions cookies
      res: await cookies(),
    });

    if (result.token) {
      const cookieStore = await cookies();
      cookieStore.set("payload-token", result.token, {
        path: "/",
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 60 * 60 * 24 * 7,
      });
    }
  } catch (err: unknown) {
    console.error("Sign up error:", err);
    return { error: (err as Error).message || "Failed to create account" };
  }

  revalidatePath("/", "layout");
  return { success: true };
}

export async function signInAction(data: { email: string; password: string }) {
  const payload = await getPayload({ config: configPromise });
  try {
    const result = await payload.login({
      collection: "users",
      data: {
        email: data.email,
        password: data.password,
      },
      // @ts-expect-error - Payload 3.0 type issues with server actions cookies
      res: await cookies(),
    });

    if (!result.user || !result.token) {
      return { error: "Invalid email or password" };
    }

    // Manually set the cookie as a failsafe
    const cookieStore = await cookies();
    cookieStore.set("payload-token", result.token, {
      path: "/",
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax", // Crucial for local dev with different auth systems
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    revalidatePath("/", "layout");
    return { success: true };
  } catch (error) {
    console.error("signInAction error:", error);
    return { error: "An error occurred during sign in" };
  }
}

export async function signOutAction() {
  const cookieStore = await cookies();
  cookieStore.delete("payload-token");
  
  revalidatePath("/", "layout");
  redirect("/sign-in");
}

export async function getCurrentUser() {
  try {
    const payload = await getPayload({ config: configPromise });
    const userHeaders = await headers();
    const { user } = await payload.auth({ headers: userHeaders });
    return user;
  } catch (error) {
    console.error("Error getting current user:", error);
    return null;
  }
}

export async function updateUserAction(data: {
  name?: string;
  email?: string;
  avatar?: string;
}) {
  const payload = await getPayload({ config: configPromise });
  const user = await getCurrentUser();

  if (!user) {
    return { error: "Not authenticated" };
  }

  try {
    const updatedUser = await payload.update({
      collection: "users",
      id: user.id,
      data: {
        ...data,
      },
    } as any); // eslint-disable-line @typescript-eslint/no-explicit-any

    revalidatePath("/", "layout");
    return { success: true, user: updatedUser };
  } catch (error) {
    console.error("updateUserAction error:", error);
    return { error: "Failed to update profile" };
  }
}

export async function changePasswordAction(data: {
  currentPassword: string;
  newPassword: string;
}) {
  const user = await getCurrentUser();
  if (!user) {
    return { error: "Not authenticated" };
  }

  if (!data.newPassword || data.newPassword.length < 6) {
    return { error: "New password must be at least 6 characters long" };
  }

  const payload = await getPayload({ config: configPromise });

  try {
    // Verify current password by attempting login
    const loginAttempt = await payload.login({
      collection: "users",
      data: {
        email: user.email,
        password: data.currentPassword,
      },
    });

    if (!loginAttempt.user) {
      return { error: "Current password does not match our records" };
    }

    // Update with new password
    await payload.update({
      collection: "users",
      id: user.id,
      data: {
        password: data.newPassword,
      },
    });

    return { success: true };
  } catch (err) {
    console.error("changePasswordAction error:", err);
    return { error: "Failed to update password. Please check your current password." };
  }
}

/* ───────────────────── Password reset ───────────────────── */

const RESET_TOKEN_TTL_MS = 30 * 60 * 1000; // 30 minutes
const RESET_THROTTLE_WINDOW_MS = 15 * 60 * 1000;
const RESET_THROTTLE_MAX = 3;

// Best-effort in-memory throttle. In a multi-instance deployment this should be
// backed by a shared store (e.g. Upstash Redis) to be fully reliable.
const resetAttempts = new Map<string, { count: number; resetAt: number }>();

function isResetThrottled(key: string) {
  const now = Date.now();
  const entry = resetAttempts.get(key);

  if (!entry || entry.resetAt <= now) {
    resetAttempts.set(key, { count: 1, resetAt: now + RESET_THROTTLE_WINDOW_MS });
    return false;
  }

  if (entry.count >= RESET_THROTTLE_MAX) return true;

  entry.count += 1;
  return false;
}

function getAppUrl() {
  return (
    process.env.NEXT_PUBLIC_APP_URL ||
    process.env.NEXT_PUBLIC_SERVER_URL ||
    "http://localhost:3000"
  ).replace(/\/$/, "");
}

function passwordResetEmail(resetUrl: string) {
  return `
<!doctype html>
<html>
  <body style="margin:0;padding:0;background:#f6f7f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f6f7f5;padding:40px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#ffffff;border:1px solid #e2e8f0;border-radius:16px;overflow:hidden;">
            <tr>
              <td style="padding:28px 32px 0;">
                <div style="font-size:11px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;color:#059669;">Cisco Chemical</div>
                <h1 style="margin:12px 0 0;font-size:22px;line-height:1.25;color:#0f172a;">Reset your password</h1>
              </td>
            </tr>
            <tr>
              <td style="padding:16px 32px 0;">
                <p style="margin:0;font-size:14px;line-height:1.6;color:#475569;">
                  We received a request to reset the password for your Cisco Chemical account.
                  This link is valid for 30 minutes and can only be used once.
                </p>
                <table role="presentation" cellpadding="0" cellspacing="0" style="margin:24px 0;">
                  <tr>
                    <td style="border-radius:10px;background:#059669;">
                      <a href="${resetUrl}" style="display:inline-block;padding:13px 24px;font-size:14px;font-weight:600;color:#ffffff;text-decoration:none;border-radius:10px;">Choose a new password</a>
                    </td>
                  </tr>
                </table>
                <p style="margin:0 0 8px;font-size:12px;line-height:1.6;color:#94a3b8;">If the button doesn't work, copy and paste this link into your browser:</p>
                <p style="margin:0 0 24px;font-size:12px;line-height:1.6;word-break:break-all;color:#059669;">${resetUrl}</p>
                <p style="margin:0;font-size:12px;line-height:1.6;color:#94a3b8;">
                  Didn't request this? You can safely ignore this email — your password will stay unchanged.
                </p>
              </td>
            </tr>
            <tr>
              <td style="padding:24px 32px 28px;">
                <div style="border-top:1px solid #e2e8f0;padding-top:16px;font-size:11px;line-height:1.6;color:#94a3b8;">
                  Cisco Chemical Inc · Industrial Chemical Manufacturing &amp; Distribution
                </div>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export async function requestPasswordResetAction(data: { email: string }) {
  const email = (data.email || "").trim().toLowerCase();

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: "Please enter a valid email address" };
  }

  // Always report success so the UI can't be used to enumerate accounts.
  if (isResetThrottled(email)) {
    return { success: true };
  }

  try {
    const payload = await getPayload({ config: configPromise });

    const { docs } = await payload.find({
      collection: "users",
      where: { email: { equals: email } },
      limit: 1,
      depth: 0,
    });

    if (docs.length === 0) {
      return { success: true };
    }

    const token = await payload.forgotPassword({
      collection: "users",
      data: { email },
      disableEmail: true,
      expiration: RESET_TOKEN_TTL_MS,
    });

    if (!token) {
      return { success: true };
    }

    const resetUrl = `${getAppUrl()}/reset-password?token=${encodeURIComponent(token)}`;
    const apiKey = process.env.RESEND_API_KEY;

    if (!apiKey) {
      console.warn(
        `[password-reset] RESEND_API_KEY is not set. Reset link for ${email}: ${resetUrl}`,
      );
      return { success: true };
    }

    const resend = new Resend(apiKey);
    await resend.emails.send({
      from:
        process.env.RESEND_FROM_EMAIL ||
        "Cisco Chemical <onboarding@resend.dev>",
      to: email,
      subject: "Reset your Cisco Chemical password",
      html: passwordResetEmail(resetUrl),
    });

    return { success: true };
  } catch (error) {
    console.error("requestPasswordResetAction error:", error);
    // Fail quietly to avoid leaking whether the account exists.
    return { success: true };
  }
}

export async function resetPasswordAction(data: {
  token: string;
  password: string;
}) {
  const token = (data.token || "").trim();

  if (!token) {
    return { error: "This reset link is invalid or incomplete." };
  }

  if (!data.password || data.password.length < 8) {
    return { error: "Password must be at least 8 characters long." };
  }

  if (!/[a-zA-Z]/.test(data.password) || !/\d/.test(data.password)) {
    return { error: "Password must contain at least one letter and one number." };
  }

  try {
    const payload = await getPayload({ config: configPromise });

    await payload.resetPassword({
      collection: "users",
      data: { token, password: data.password },
      overrideAccess: true,
    });

    return { success: true };
  } catch (error) {
    console.error("resetPasswordAction error:", error);
    return {
      error:
        "This reset link is invalid or has expired. Please request a new one.",
    };
  }
}

/* ─────────────────────────── Cart ─────────────────────────── */

export async function getCartAction() {
  const user = await getCurrentUser();
  if (!user) return null;

  try {
    const payload = await getPayload({ config: configPromise });
    const fullUser = await payload.findByID({
      collection: "users",
      id: user.id,
    });
    return fullUser.cart || [];
  } catch (error) {
    console.error("getCartAction error:", error);
    return null;
  }
}

export async function syncCartAction(cartItems: { id: string; quantity: number; name: string; price: number; image: string; slug: string; isSample?: boolean }[]) {
  const user = await getCurrentUser();
  if (!user) return { error: "Not authenticated" };

  try {
    const payload = await getPayload({ config: configPromise });

    // Format items for Payload array
    const formattedCart = cartItems.map((item) => {
      // Extract numeric ID from "ID-sample" if present
      const baseId = item.id.includes("-sample") 
        ? Number(item.id.replace("-sample", "")) 
        : Number(item.id);
        
      return {
        product: baseId,
        quantity: item.quantity,
        name: item.name,
        price: item.price,
        image: item.image,
        slug: item.slug,
        isSample: item.id.includes("-sample") || item.isSample || false,
      };
    });

    await payload.update({
      collection: "users",
      id: user.id,
      data: {
        cart: formattedCart,
      },
    } as any); // eslint-disable-line @typescript-eslint/no-explicit-any

    return { success: true };
  } catch (error) {
    console.error("syncCartAction error:", error);
    return { error: "Failed to sync cart" };
  }
}
