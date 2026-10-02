
import "dotenv/config";

import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is not configured.");
}

const pool = new Pool({
  connectionString,
});

const adapter = new PrismaPg(pool);

const prisma = new PrismaClient({
  adapter,
});

const products = [
  {
    name: "Olive Ceramic Vase",
    slug: "olive-ceramic-vase",
    price: "84.00",
    category: "Living",
    image: "/products/olive-vase.jpg",
    description:
      "A hand-finished ceramic vase for quiet spaces.",
    stock: 10,
  },
  {
    name: "Oak Desk Tray",
    slug: "oak-desk-tray",
    price: "68.00",
    category: "Workspace",
    image: "/products/oak-tray.jpg",
    description:
      "A simple oak tray designed to organize everyday objects.",
    stock: 10,
  },
  {
    name: "Stoneware Cup",
    slug: "stoneware-cup",
    price: "32.00",
    category: "Kitchen",
    image: "/products/stoneware-cup.jpg",
    description:
      "A tactile stoneware cup made for everyday rituals.",
    stock: 10,
  },
];

const collections = [
  {
    name: "Home",
    slug: "home",
    description:
      "Objects that bring warmth, balance, and quiet character into your space.",
    image: "/products/verde-home.jpg",
  },
  {
    name: "Desk",
    slug: "desk",
    description:
      "Calm, functional pieces designed to make work feel more considered.",
    image: "/products/verde-desk.jpg",
  },
  {
    name: "Table",
    slug: "table",
    description:
      "Pieces made for gathering, sharing, and the rituals around the table.",
    image: "/products/verde-table.jpg",
  },
];

const main = async () => {
  for (const product of products) {
    await prisma.product.upsert({
      where: {
        slug: product.slug,
      },
      update: {
        name: product.name,
        price: product.price,
        category: product.category,
        image: product.image,
        description: product.description,
        stock: product.stock,
      },
      create: product,
    });
  }

  for (const collection of collections) {
    await prisma.collection.upsert({
      where: {
        slug: collection.slug,
      },
      update: {
        name: collection.name,
        description: collection.description,
        image: collection.image,
      },
      create: collection,
    });
  }

  console.log("VERDE products and collections seeded successfully.");
};

main()
  .catch((error) => {
    console.error("VERDE seed failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
