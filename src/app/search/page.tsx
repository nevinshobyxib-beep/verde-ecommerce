
"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";

import Navbar from "@/components/Navbar";
import ProductCard from "@/components/ProductCard";

import { products } from "@/data/products";

const SearchPage = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const searchResults = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    if (!query) {
      return products;
    }

    return products.filter((product) => {
      return (
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query)
      );
    });
  }, [searchTerm]);

  return (
    <main className="min-h-screen bg-[#B7B89A] text-[#183C2B]">
      <Navbar />

      {/* Header */}
      <section className="px-4 pb-14 pt-32 sm:px-6 sm:pb-20 sm:pt-40">
        <div className="mx-auto max-w-7xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              ease: "easeOut",
            }}
            className="text-xs uppercase tracking-[0.3em] text-[#183C2B]/50 sm:text-sm"
          >
            Search VERDE
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.9,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-5 max-w-4xl text-5xl font-medium leading-[0.95] tracking-[-0.05em] sm:text-7xl md:text-8xl"
          >
            Find something
            <br />
            worth keeping.
          </motion.h1>

          {/* Search Input */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.25,
            }}
            className="relative mt-10 max-w-3xl"
          >
            <input
              type="search"
              value={searchTerm}
              onChange={(event) =>
                setSearchTerm(event.target.value)
              }
              placeholder="Search objects, categories, materials..."
              aria-label="Search VERDE products"
              className="h-16 w-full rounded-full border border-[#183C2B]/15 bg-[#F3F0DF]/35 px-6 pr-16 text-base outline-none transition placeholder:text-[#183C2B]/40 focus:border-[#183C2B]/30 focus:bg-[#F3F0DF]/50 sm:h-18 sm:px-7"
            />

            {/* Search Icon */}
            <div className="pointer-events-none absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#183C2B] text-[#F3F0DF] sm:right-5 sm:h-11 sm:w-11">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-5 w-5"
              >
                <circle
                  cx="11"
                  cy="11"
                  r="6"
                />
                <path
                  strokeLinecap="round"
                  d="m16 16 4 4"
                />
              </svg>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Results */}
      <section className="px-4 pb-24 sm:px-6 sm:pb-32">
        <div className="mx-auto max-w-7xl">

          <div className="mb-10 flex items-end justify-between gap-6 border-b border-[#183C2B]/10 pb-5">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-[#183C2B]/50">
                Results
              </p>

              <h2 className="mt-3 text-3xl font-medium tracking-[-0.03em] sm:text-4xl">
                {searchTerm.trim()
                  ? `Results for "${searchTerm}"`
                  : "All objects"}
              </h2>
            </div>

            <p className="shrink-0 text-sm text-[#183C2B]/50">
              {searchResults.length}{" "}
              {searchResults.length === 1
                ? "object"
                : "objects"}
            </p>
          </div>

          {searchResults.length > 0 ? (
            <motion.div
              layout
              className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3"
            >
              {searchResults.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-[2rem] border border-[#183C2B]/10 bg-[#F3F0DF]/20 px-6 py-20 text-center"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#183C2B] text-[#F3F0DF]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="h-6 w-6"
                >
                  <circle
                    cx="11"
                    cy="11"
                    r="6"
                  />
                  <path
                    strokeLinecap="round"
                    d="m16 16 4 4"
                  />
                </svg>
              </div>

              <h3 className="mt-6 text-2xl font-medium">
                Nothing found.
              </h3>

              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#183C2B]/60">
                Try another search term or explore the
                complete VERDE collection.
              </p>
            </motion.div>
          )}

        </div>
      </section>
    </main>
  );
};

export default SearchPage;
