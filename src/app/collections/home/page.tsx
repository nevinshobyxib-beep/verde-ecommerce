"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import Navbar from "@/components/Navbar";
import ProductCard from "@/components/ProductCard";

import { products } from "@/data/products";

const HomeCollectionPage = () => {
  const homeProducts = products.filter(
    (product) => product.category === "Living"
  );

  return (
    <main className="min-h-screen bg-[#B7B89A] text-[#183C2B]">
      <Navbar />

      {/* Hero */}
      <section className="px-4 pb-16 pt-32 sm:px-6 sm:pb-20 sm:pt-40">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <p className="text-xs uppercase tracking-[0.3em] text-[#183C2B]/50 sm:text-sm">
              Collection 01 · Home
            </p>

            <h1 className="mt-5 max-w-5xl text-5xl font-medium leading-[0.95] tracking-[-0.05em] sm:text-7xl md:text-8xl">
              Objects for
              <br />
              slower spaces.
            </h1>

            <p className="mt-8 max-w-xl text-base leading-7 text-[#183C2B]/65 sm:text-lg">
              Thoughtful pieces for rooms that feel calm, warm,
              and lived in. Designed to become part of the everyday.
            </p>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.94,
              y: 30,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            transition={{
              duration: 1,
              delay: 0.25,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group relative mt-12 overflow-hidden rounded-[2rem] sm:mt-16 sm:rounded-[2.5rem]"
          >
            <motion.img
              src="/products/verde-home.jpg"
              alt="VERDE Home collection"
              initial={{ scale: 1.08 }}
              animate={{ scale: 1 }}
              transition={{
                duration: 1.4,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="aspect-[16/9] h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-black/10" />

            <div className="absolute bottom-5 left-5 sm:bottom-8 sm:left-8">
              <div className="rounded-2xl bg-[#F3F0DF]/80 px-5 py-4 backdrop-blur-md sm:px-6 sm:py-5">
                <p className="text-xs uppercase tracking-[0.2em] text-[#183C2B]/50">
                  VERDE Home
                </p>

                <p className="mt-2 text-lg font-medium sm:text-xl">
                  Calm objects. Quiet spaces.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Collection Introduction */}
      <section className="px-4 py-20 sm:px-6 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:items-end">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{
              once: true,
              amount: 0.3,
            }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <p className="text-xs uppercase tracking-[0.25em] text-[#183C2B]/50">
              The Home Collection
            </p>

            <h2 className="mt-5 max-w-2xl text-4xl font-medium leading-tight tracking-[-0.04em] sm:text-5xl md:text-6xl">
              Less noise.
              <br />
              More presence.
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{
              once: true,
              amount: 0.3,
            }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="max-w-lg text-base leading-8 text-[#183C2B]/65"
          >
            Our Home collection is built around objects that
            don't demand attention. Instead, they quietly become
            part of the spaces and rituals you return to every day.
          </motion.p>
        </div>
      </section>

      {/* Products */}
      <section className="px-4 pb-24 sm:px-6 sm:pb-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex items-end justify-between gap-6 border-b border-[#183C2B]/10 pb-5">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-[#183C2B]/50">
                Shop Home
              </p>

              <h2 className="mt-3 text-3xl font-medium tracking-[-0.03em] sm:text-4xl">
                Everyday objects
              </h2>
            </div>

            <p className="text-sm text-[#183C2B]/50">
              {homeProducts.length} objects
            </p>
          </div>

          {homeProducts.length > 0 ? (
            <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {homeProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-[2rem] border border-[#183C2B]/10 bg-[#F3F0DF]/20 px-6 py-16 text-center">
              <p className="text-[#183C2B]/60">
                New Home objects are coming soon.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Back to Collections */}
      <section className="px-4 pb-20 sm:px-6 sm:pb-28">
        <div className="mx-auto max-w-7xl border-t border-[#183C2B]/10 pt-8">
          <Link
            href="/collections"
            className="group inline-flex items-center gap-3 text-sm text-[#183C2B]/60 transition hover:text-[#183C2B]"
          >
            <span className="transition-transform duration-300 group-hover:-translate-x-1">
              ←
            </span>

            Back to Collections
          </Link>
        </div>
      </section>
    </main>
  );
};

export default HomeCollectionPage;