import * as dotenv from "dotenv";
import { getPayload } from "payload";
import config from "../payload.config";
import path from "path";
import { fileURLToPath } from "url";

// Load .env
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const slugify = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/ /g, "-")
    .replace(/[^\w-]+/g, "");

const normalizeName = (value: string) =>
  value.trim().toLowerCase().replace(/\s+/g, " ");

/**
 * Merge categories that share the same name (case/whitespace-insensitive),
 * re-point their products at the oldest record, then delete the extras.
 * This repairs databases that were seeded more than once.
 */
async function dedupeCategories(payload: Awaited<ReturnType<typeof getPayload>>) {
  const { docs: categories } = await payload.find({
    collection: "categories",
    limit: 1000,
    sort: "createdAt",
    depth: 0,
  });

  const groups = new Map<string, typeof categories>();
  for (const category of categories) {
    const key = normalizeName(category.name);
    const group = groups.get(key) ?? [];
    group.push(category);
    groups.set(key, group);
  }

  let deleted = 0;
  let remapped = 0;

  for (const [name, group] of groups) {
    if (group.length < 2) continue;

    const [canonical, ...duplicates] = group;
    const duplicateIds = duplicates.map((category) => category.id);

    const { docs: affectedProducts } = await payload.find({
      collection: "products",
      where: { category: { in: duplicateIds } },
      limit: 1000,
      depth: 0,
    });

    for (const product of affectedProducts) {
      await payload.update({
        collection: "products",
        id: product.id,
        data: { category: canonical.id },
      });
      remapped += 1;
    }

    await payload.delete({
      collection: "categories",
      where: { id: { in: duplicateIds } },
    });
    deleted += duplicateIds.length;

    console.log(
      `Merged ${duplicateIds.length} duplicate categor${duplicateIds.length === 1 ? "y" : "ies"} for "${name}"`,
    );
  }

  return { deleted, remapped };
}

async function ensureCategory(
  payload: Awaited<ReturnType<typeof getPayload>>,
  name: string,
) {
  const { docs } = await payload.find({
    collection: "categories",
    where: { name: { equals: name } },
    limit: 1,
    depth: 0,
  });

  if (docs[0]) return docs[0];

  const created = await payload.create({
    collection: "categories",
    data: { name },
  });
  console.log(`Created category: ${name}`);
  return created;
}

async function ensureMedia(
  payload: Awaited<ReturnType<typeof getPayload>>,
  file: { name: string; filename: string },
) {
  const { docs } = await payload.find({
    collection: "media",
    where: { filename: { equals: file.filename } },
    limit: 1,
    depth: 0,
  });

  if (docs[0]) return docs[0];

  const filePath = path.resolve(
    __dirname,
    "../../public/images",
    file.filename,
  );

  try {
    const media = await payload.create({
      collection: "media",
      data: { alt: file.name },
      filePath,
    });
    console.log(`Created media: ${file.name}`);
    return media;
  } catch (error) {
    console.warn(
      `Could not create media ${file.name}, skipping:`,
      error instanceof Error ? error.message : error,
    );
    return null;
  }
}

const seed = async () => {
  try {
    const payload = await getPayload({ config });

    console.log("Starting Seeding Process...");

    // 1. Ensure a default admin exists (matched by email, so re-runs are safe).
    const adminEmail = "admin@cisco.com";
    const existingAdmin = await payload.find({
      collection: "users",
      where: { email: { equals: adminEmail } },
      limit: 1,
      depth: 0,
    });

    if (existingAdmin.docs.length === 0) {
      console.log("Creating default admin user...");
      await payload.create({
        collection: "users",
        data: {
          name: "Admin",
          email: adminEmail,
          password: "adminpassword123",
          role: "admin",
        },
      });
    } else {
      console.log("Admin user already exists, skipping.");
    }

    // 2. Repair duplicate categories left behind by earlier seed runs.
    const dedupe = await dedupeCategories(payload);
    if (dedupe.deleted > 0) {
      console.log(
        `Category cleanup: removed ${dedupe.deleted}, re-linked ${dedupe.remapped} products.`,
      );
    } else {
      console.log("Category cleanup: no duplicates found.");
    }

    // 3. Ensure media items exist (deduplicated by filename).
    console.log("Ensuring media items...");
    const mediaFiles = [
      { name: "Chem 1", filename: "hero-industrial.webp" },
      { name: "Chem 2", filename: "hero-lab.webp" },
      { name: "Chem 3", filename: "hero-molecular.webp" },
    ];

    const mediaItems = [];
    for (const file of mediaFiles) {
      const media = await ensureMedia(payload, file);
      if (media) mediaItems.push(media);
    }

    // 4. Ensure categories exist.
    const categoriesData = [
      "Polymers",
      "Pigments",
      "Battery Materials",
      "Disinfectants",
      "Green Chemistry",
      "Specialty Chemicals",
    ];

    const categories = [];
    for (const name of categoriesData) {
      categories.push(await ensureCategory(payload, name));
    }

    // 5. Upsert products by slug.
    const productsData = [
      {
        name: "Polyethylene Glycol (PEG)",
        categoryName: "Polymers",
        price: 250,
        stock: 120,
        description:
          "High-purity PEG for pharmaceutical and cosmetic applications with excellent solubility.",
      },
      {
        name: "Titanium Dioxide",
        categoryName: "Pigments",
        price: 450,
        stock: 85,
        description:
          "Premium grade titanium dioxide with superior opacity and brightness.",
      },
      {
        name: "Lithium Carbonate",
        categoryName: "Battery Materials",
        price: 1200,
        stock: 45,
        description:
          "Battery-grade lithium carbonate for next-generation energy storage.",
      },
      {
        name: "Sodium Hypochlorite",
        categoryName: "Disinfectants",
        price: 120,
        stock: 300,
        description:
          "Industrial strength disinfectant for water treatment and surface sanitization.",
      },
      {
        name: "Bio-based Solvent",
        categoryName: "Green Chemistry",
        price: 320,
        stock: 150,
        description:
          "Eco-friendly solvent derived from renewable resources, low VOC.",
      },
      {
        name: "Custom Polymer Blend",
        categoryName: "Specialty Chemicals",
        price: 890,
        stock: 20,
        description:
          "Bespoke polymer formulation designed for high-impact industrial use.",
      },
    ];

    let created = 0;
    let updated = 0;

    for (const [index, product] of productsData.entries()) {
      const category = categories.find(
        (item) => item.name === product.categoryName,
      );
      if (!category) {
        console.warn(
          `Skipping ${product.name}: category ${product.categoryName} not found.`,
        );
        continue;
      }

      const slug = slugify(product.name);
      const existing = await payload.find({
        collection: "products",
        where: { slug: { equals: slug } },
        limit: 1,
        depth: 0,
      });

      const imageId =
        mediaItems[index % Math.max(mediaItems.length, 1)]?.id ??
        existing.docs[0]?.mainImage ??
        undefined;

      if (!imageId) {
        console.warn(
          `Skipping ${product.name}: no image available and none set.`,
        );
        continue;
      }

      const data = {
        name: product.name,
        category: category.id,
        price: product.price,
        stock: product.stock,
        mainImage: imageId,
        description: product.description as any, // eslint-disable-line @typescript-eslint/no-explicit-any
        slug,
      };

      if (existing.docs[0]) {
        await payload.update({
          collection: "products",
          id: existing.docs[0].id,
          data,
        });
        updated += 1;
        console.log(`Updated product: ${product.name}`);
      } else {
        await payload.create({ collection: "products", data });
        created += 1;
        console.log(`Created product: ${product.name}`);
      }
    }

    console.log(
      `Seeding finished — products created: ${created}, updated: ${updated}.`,
    );
    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error);
    process.exit(1);
  }
};

seed();
