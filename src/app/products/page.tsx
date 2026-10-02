"use client";

import { useEffect, useState } from "react";

import { motion, AnimatePresence } from "framer-motion";

import Navbar from "@/components/Navbar";

import ProductCard from "@/components/ProductCard";

import type { Product } from "@/types/product";

const ProductsPage = () => {
  const [products, setProducts] = useState<Product[]>([]);

  const [selectedCategory, setSelectedCategory] =
    useState("All");

  const [selectedSort, setSelectedSort] =
    useState("Featured");

  const [isSortOpen, setIsSortOpen] =
    useState(false);

  const [isLoading, setIsLoading] =
    useState(true);

  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setIsLoading(true);
        setError("");

        const response = await fetch(
          "/api/products"
        );

        if (!response.ok) {
          throw new Error(
            "Unable to fetch products."
          );
        }

        const data = await response.json();

        const formattedProducts: Product[] =
          data.products.map(
            (product: Product) => ({
              ...product,
              price: Number(product.price),
            })
          );

        setProducts(formattedProducts);
      } catch (error) {
        console.error(
          "Products fetch error:",
          error
        );

        setError(
          "Unable to load products. Please try again."
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter(
          (product) =>
            product.category ===
            selectedCategory
        );

  const sortedProducts = [
    ...filteredProducts,
  ].sort((a, b) => {
    if (
      selectedSort ===
      "Price: Low to High"
    ) {
      return a.price - b.price;
    }

    if (
      selectedSort ===
      "Price: High to Low"
    ) {
      return b.price - a.price;
    }

    if (
      selectedSort ===
      "Name: A → Z"
    ) {
      return a.name.localeCompare(
        b.name
      );
    }

    return 0;
  });

  const sortOptions = [
    "Featured",
    "Price: Low to High",
    "Price: High to Low",
    "Name: A → Z",
  ];

  return (
    <main className="min-h-screen bg-[#B7B89A] text-[#183C2B]">

      <Navbar />

      {/* Shop Header */}
      <section className="px-6 pb-16 pt-36 sm:pb-20">
        <div className="mx-auto max-w-7xl">

          <motion.p
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.7,
              ease: "easeOut",
            }}
            className="text-sm uppercase tracking-[0.3em] text-[#183C2B]/50"
          >
            VERDE Shop
          </motion.p>

          <motion.h1
            initial={{
              opacity: 0,
              y: 50,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.9,
              delay: 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-5 max-w-3xl text-5xl font-medium leading-[0.95] tracking-[-0.05em] sm:text-6xl md:text-7xl"
          >
            Objects for
            <br />
            everyday rituals.
          </motion.h1>

          <motion.p
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              delay: 0.35,
              ease: "easeOut",
            }}
            className="mt-7 max-w-xl text-base leading-7 text-[#183C2B]/65 sm:text-lg"
          >
            Discover thoughtfully designed pieces made to bring
            simplicity, character, and beauty into everyday life.
          </motion.p>

        </div>
      </section>

      {/* Products */}
      <section className="px-6 pb-24 sm:pb-32">
        <div className="mx-auto max-w-7xl">

          {/* Filters */}
          <motion.div
            initial={{
              opacity: 0,
              y: 25,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.7,
              delay: 0.5,
              ease: "easeOut",
            }}
            className="mb-10 flex flex-col gap-6 border-y border-[#183C2B]/10 py-5 sm:flex-row sm:items-center sm:justify-between"
          >

            {/* Categories */}
            <div className="flex flex-wrap gap-3">
              {[
                "All",
                "Living",
                "Workspace",
                "Kitchen",
              ].map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() =>
                    setSelectedCategory(
                      category
                    )
                  }
                  className={`rounded-full px-5 py-2.5 text-sm transition duration-300 ${
                    selectedCategory ===
                    category
                      ? "bg-[#183C2B] text-[#F3F0DF]"
                      : "border border-[#183C2B]/15 hover:bg-[#F3F0DF]/40"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Custom Sort Dropdown */}
            <div className="relative">

              <button
                type="button"
                onClick={() =>
                  setIsSortOpen(
                    (current) =>
                      !current
                  )
                }
                className="flex min-w-48 items-center justify-between gap-6 rounded-full border border-[#183C2B]/15 bg-[#F3F0DF]/20 px-5 py-2.5 text-sm transition duration-300 hover:bg-[#F3F0DF]/40"
              >
                <span>
                  Sort: {selectedSort}
                </span>

                <motion.span
                  animate={{
                    rotate: isSortOpen
                      ? 180
                      : 0,
                  }}
                  transition={{
                    duration: 0.2,
                  }}
                >
                  ↓
                </motion.span>
              </button>

              {/* Dropdown Menu */}
              <AnimatePresence>
                {isSortOpen && (
                  <motion.div
                    initial={{
                      opacity: 0,
                      y: -8,
                      scale: 0.98,
                    }}
                    animate={{
                      opacity: 1,
                      y: 8,
                      scale: 1,
                    }}
                    exit={{
                      opacity: 0,
                      y: -8,
                      scale: 0.98,
                    }}
                    transition={{
                      duration: 0.2,
                    }}
                    className="absolute right-0 z-30 mt-2 w-56 overflow-hidden rounded-2xl border border-[#183C2B]/10 bg-[#F3F0DF]/95 p-2 shadow-xl backdrop-blur-xl"
                  >
                    {sortOptions.map(
                      (option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => {
                            setSelectedSort(
                              option
                            );
                            setIsSortOpen(
                              false
                            );
                          }}
                          className={`w-full rounded-xl px-4 py-3 text-left text-sm transition duration-200 ${
                            selectedSort ===
                            option
                              ? "bg-[#183C2B] text-[#F3F0DF]"
                              : "text-[#183C2B] hover:bg-[#D4D3B8]"
                          }`}
                        >
                          {option}
                        </button>
                      )
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </motion.div>

          {/* Product Count */}
          <motion.p
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              duration: 0.6,
              delay: 0.6,
            }}
            className="mb-8 text-sm text-[#183C2B]/50"
          >
            {isLoading
              ? "Loading objects..."
              : `${sortedProducts.length} objects`}
          </motion.p>

          {/* Loading */}
          {isLoading && (
            <div className="py-20 text-center">
              <p className="text-sm text-[#183C2B]/50">
                Loading VERDE objects...
              </p>
            </div>
          )}

          {/* Error */}
          {!isLoading && error && (
            <div className="rounded-2xl border border-red-900/10 bg-[#F3F0DF]/30 p-6">
              <p className="text-sm text-red-700">
                {error}
              </p>
            </div>
          )}

          {/* Empty State */}
          {!isLoading &&
            !error &&
            sortedProducts.length === 0 && (
              <div className="py-20 text-center">
                <p className="text-sm text-[#183C2B]/50">
                  No objects found.
                </p>
              </div>
            )}

          {/* Product Grid */}
          {!isLoading &&
            !error &&
            sortedProducts.length > 0 && (
              <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">

                {sortedProducts.map(
                  (product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                    />
                  )
                )}

              </div>
            )}

        </div>
      </section>
    </main>
  );
};

export default ProductsPage;
