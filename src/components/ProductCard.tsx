
"use client";

import { useState } from "react";

import Link from "next/link";

import { useRouter } from "next/navigation";

import { motion } from "framer-motion";

import type { Product } from "@/types/product";

import { useWishlist } from "@/context/WishlistContext";

type ProductCardProps = {
  product: Product;
};

const ProductCard = ({
  product,
}: ProductCardProps) => {
  const router = useRouter();

  const {
    addToWishlist,
    removeFromWishlist,
    isSaved,
  } = useWishlist();

  const [isSaving, setIsSaving] =
    useState(false);

  const saved = isSaved(product.id);

  const handleWishlist = async (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    event.preventDefault();
    event.stopPropagation();

    if (isSaving) {
      return;
    }

    setIsSaving(true);

    try {
      if (saved) {
        await removeFromWishlist(
          product.id
        );

        return;
      }

      const result =
        await addToWishlist(
          product.id
        );

      if (result.requiresLogin) {
        router.push("/login");
      }
    } catch (error) {
      console.error(
        "Wishlist action failed:",
        error
      );
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <motion.article
      initial={{
        opacity: 0,
        y: 40,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.2,
      }}
      transition={{
        duration: 0.7,
        ease: "easeOut",
      }}
      className="group"
    >
      {/* Product image */}
      <div className="relative">

        <Link
          href={`/products/${product.slug}`}
          className="block"
        >
          <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-[#D4D3B8]">
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />
          </div>

          <div className="mt-5 flex items-start justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#183C2B]/50">
                {product.category}
              </p>

              <h3 className="mt-2 text-lg font-medium">
                {product.name}
              </h3>
            </div>

            <p className="text-sm text-[#183C2B]/70">
              ${product.price}
            </p>
          </div>
        </Link>

        {/* Wishlist */}
        <button
          type="button"
          onClick={handleWishlist}
          disabled={isSaving}
          aria-label={
            saved
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#183C2B]/10 bg-[#F3F0DF]/90 text-xl text-[#183C2B] shadow-sm backdrop-blur-md transition duration-300 hover:bg-[#F3F0DF] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {saved ? "♥" : "♡"}
        </button>

      </div>
    </motion.article>
  );
};

export default ProductCard;
