
"use client";

import { useEffect, useState } from "react";

import { useWishlist } from "@/context/WishlistContext";

type WishlistProduct = {
  id: number;
  name: string;
  slug: string;
  description: string;
  price: number;
  image: string;
  category: string;
  stock: number;
};

type WishlistItem = {
  id: number;
  createdAt: string;
  product: WishlistProduct;
};

const AccountWishlist = () => {
  const {
    removeFromWishlist,
  } = useWishlist();

  const [items, setItems] = useState<
    WishlistItem[]
  >([]);

  const [isLoading, setIsLoading] =
    useState(true);

  const [error, setError] = useState("");

  const [removingId, setRemovingId] =
    useState<number | null>(null);

  const fetchWishlist = async () => {
    try {
      setIsLoading(true);
      setError("");

      const response = await fetch(
        "/api/wishlist",
        {
          cache: "no-store",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Unable to load wishlist."
        );
      }

      setItems(data.items || []);
    } catch (error) {
      console.error(
        "Wishlist fetch error:",
        error
      );

      setError(
        "Unable to load your saved products."
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchWishlist();
  }, []);

  const handleRemove = async (
    productId: number
  ) => {
    if (removingId !== null) {
      return;
    }

    setRemovingId(productId);
    setError("");

    try {
      /*
       * This uses WishlistContext.
       * It removes the product from PostgreSQL
       * and refreshes savedProductIds globally.
       */
      await removeFromWishlist(productId);

      /*
       * Update the Account page immediately.
       */
      setItems((currentItems) =>
        currentItems.filter(
          (item) =>
            item.product.id !== productId
        )
      );
    } catch (error) {
      console.error(
        "Remove wishlist error:",
        error
      );

      setError(
        "Unable to remove the saved product."
      );
    } finally {
      setRemovingId(null);
    }
  };

  if (isLoading) {
    return (
      <div className="rounded-[2rem] border border-[#183C2B]/10 bg-[#F3F0DF]/20 p-6 sm:p-8">
        <p className="text-xs uppercase tracking-[0.2em] text-[#183C2B]/40">
          Saved
        </p>

        <h2 className="mt-4 text-2xl font-medium">
          Wishlist
        </h2>

        <p className="mt-3 text-sm text-[#183C2B]/55">
          Loading your saved products...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-[2rem] border border-red-900/10 bg-[#F3F0DF]/20 p-6 sm:p-8">
        <p className="text-xs uppercase tracking-[0.2em] text-[#183C2B]/40">
          Saved
        </p>

        <h2 className="mt-4 text-2xl font-medium">
          Wishlist
        </h2>

        <p className="mt-3 text-sm text-red-700">
          {error}
        </p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="rounded-[2rem] border border-[#183C2B]/10 bg-[#F3F0DF]/20 p-6 sm:p-8">
        <p className="text-xs uppercase tracking-[0.2em] text-[#183C2B]/40">
          Saved
        </p>

        <h2 className="mt-4 text-2xl font-medium">
          Wishlist
        </h2>

        <p className="mt-3 text-sm leading-6 text-[#183C2B]/55">
          Products you save for later will
          appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-[2rem] border border-[#183C2B]/10 bg-[#F3F0DF]/20 p-6 sm:p-8">

      <div className="border-b border-[#183C2B]/10 pb-6">
        <p className="text-xs uppercase tracking-[0.2em] text-[#183C2B]/40">
          Saved
        </p>

        <h2 className="mt-4 text-2xl font-medium">
          Wishlist
        </h2>

        <p className="mt-2 text-sm text-[#183C2B]/55">
          {items.length}{" "}
          {items.length === 1
            ? "saved object"
            : "saved objects"}
        </p>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        {items.map((item) => (
          <div
            key={item.id}
            className="overflow-hidden rounded-2xl border border-[#183C2B]/10 bg-[#F3F0DF]/25"
          >
            <a
              href={`/products/${item.product.slug}`}
              className="block"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#D4D3B8]">
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="h-full w-full object-cover transition duration-500 hover:scale-105"
                />
              </div>
            </a>

            <div className="p-5">
              <p className="text-xs uppercase tracking-[0.2em] text-[#183C2B]/40">
                {item.product.category}
              </p>

              <div className="mt-2 flex items-start justify-between gap-4">
                <a
                  href={`/products/${item.product.slug}`}
                  className="text-base font-medium transition hover:opacity-60"
                >
                  {item.product.name}
                </a>

                <p className="shrink-0 text-sm text-[#183C2B]/70">
                  ${item.product.price.toFixed(2)}
                </p>
              </div>

              <p className="mt-3 text-sm leading-6 text-[#183C2B]/55">
                {item.product.description}
              </p>

              <button
                type="button"
                onClick={() =>
                  handleRemove(
                    item.product.id
                  )
                }
                disabled={
                  removingId ===
                  item.product.id
                }
                className="mt-5 rounded-full border border-[#183C2B]/15 px-5 py-2.5 text-xs uppercase tracking-[0.15em] transition duration-300 hover:bg-[#F3F0DF]/60 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {removingId ===
                item.product.id
                  ? "Removing..."
                  : "Remove"}
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default AccountWishlist;
