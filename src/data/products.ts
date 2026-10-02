import type { Product } from "@/types/product";

export const products: Product[] = [
  {
    id: 1,
    name: "Olive Ceramic Vase",
    slug: "olive-ceramic-vase",
    price: 84,
    category: "Living",
    image:"/products/olive-vase.jpg",
    description: "A hand-finished ceramic vase for quiet spaces.",
  },
  {
    id: 2,
    name: "Oak Desk Tray",
    slug: "oak-desk-tray",
    price: 68,
    category: "Workspace",
    image: "/products/oak-tray.jpg",
    description: "A simple oak tray designed to organize everyday objects.",
  },
  {
    id: 3,
    name: "Stoneware Cup",
    slug: "stoneware-cup",
    price: 32,
    category: "Kitchen",
    image: "/products/stoneware-cup.jpg",
    description: "A tactile stoneware cup made for everyday rituals.",
  },
];