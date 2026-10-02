"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import Navbar from "@/components/Navbar";

const collections = [
  {
    name: "Home",
    slug: "home",
    description:
      "Thoughtful objects for spaces that feel calm, warm, and lived in.",
    image: "/products/verde-home.jpg",
    size: "large",
  },
  {
    name: "Desk",
    slug: "desk",
    description:
      "Simple pieces for focused work and slower creative rituals.",
    image: "/products/verde-desk.jpg",
    size: "small",
  },
  {
    name: "Table",
    slug: "table",
    description:
      "Everyday objects designed for gathering, serving, and sharing.",
    image: "/products/verde-table.jpg",
    size: "small",
  },
];

const CollectionsPage = () => {
  return (
    <main className="min-h-screen bg-[#B7B89A] text-[#183C2B]">
      <Navbar />

      {/* Hero */}
      <section className="px-4 pb-20 pt-32 sm:px-6 sm:pb-28 sm:pt-40">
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
            VERDE Collections
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.9,
              delay: 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-5 max-w-5xl text-5xl font-medium leading-[0.95] tracking-[-0.05em] sm:text-7xl md:text-8xl"
          >
            Objects for
            <br />
            every ritual.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.35,
              ease: "easeOut",
            }}
            className="mt-8 max-w-xl text-base leading-7 text-[#183C2B]/65 sm:text-lg"
          >
            Explore VERDE through the spaces and moments where
            everyday objects become part of your routine.
          </motion.p>
        </div>
      </section>

      {/* Collections */}
      <section className="px-4 pb-24 sm:px-6 sm:pb-32">
        <div className="mx-auto max-w-7xl">

          {/* Home */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 0.9,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <Link
              href="/collections/home"
              className="group block"
            >
              <div className="relative aspect-[16/9] overflow-hidden rounded-[2rem] bg-[#D4D3B8] sm:rounded-[2.5rem]">
                <motion.img
                  src={collections[0].image}
                  alt="VERDE Home collection"
                  whileHover={{ scale: 1.04 }}
                  transition={{
                    duration: 0.8,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="h-full w-full object-cover"
                />

                <div className="absolute inset-0 bg-black/10 transition duration-500 group-hover:bg-black/5" />

                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between sm:bottom-8 sm:left-8 sm:right-8">
                  <div className="rounded-2xl bg-[#F3F0DF]/80 px-5 py-4 backdrop-blur-md sm:px-6 sm:py-5">
                    <p className="text-xs uppercase tracking-[0.2em] text-[#183C2B]/50">
                      Collection 01
                    </p>

                    <h2 className="mt-2 text-2xl font-medium tracking-[-0.03em] sm:text-3xl">
                      Home
                    </h2>
                  </div>

                  <motion.div
                    whileHover={{ x: 4 }}
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F3F0DF]/85 text-lg backdrop-blur-md sm:h-14 sm:w-14"
                  >
                    →
                  </motion.div>
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <p className="max-w-xl text-base leading-7 text-[#183C2B]/65">
                  {collections[0].description}
                </p>

                <span className="text-sm text-[#183C2B]/50 transition group-hover:text-[#183C2B]">
                  Explore Home →
                </span>
              </div>
            </Link>
          </motion.div>

          {/* Desk + Table */}
          <div className="mt-20 grid gap-12 md:mt-28 md:grid-cols-2 md:gap-10">

            {collections.slice(1).map((collection, index) => (
              <motion.div
                key={collection.slug}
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
                  duration: 0.8,
                  delay: index * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Link
                  href={`/collections/${collection.slug}`}
                  className="group block"
                >
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-[#D4D3B8]">
                    <motion.img
                      src={collection.image}
                      alt={`VERDE ${collection.name} collection`}
                      whileHover={{ scale: 1.05 }}
                      transition={{
                        duration: 0.8,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="h-full w-full object-cover"
                    />

                    <div className="absolute inset-0 bg-black/10 transition duration-500 group-hover:bg-black/5" />

                    <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between sm:bottom-7 sm:left-7 sm:right-7">
                      <div className="rounded-2xl bg-[#F3F0DF]/80 px-5 py-4 backdrop-blur-md">
                        <p className="text-xs uppercase tracking-[0.2em] text-[#183C2B]/50">
                          Collection {index + 2}
                        </p>

                        <h2 className="mt-2 text-2xl font-medium tracking-[-0.03em]">
                          {collection.name}
                        </h2>
                      </div>

                      <motion.div
                        whileHover={{ x: 4 }}
                        className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F3F0DF]/85 text-lg backdrop-blur-md"
                      >
                        →
                      </motion.div>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-col gap-3">
                    <p className="max-w-md text-base leading-7 text-[#183C2B]/65">
                      {collection.description}
                    </p>

                    <span className="text-sm text-[#183C2B]/50 transition group-hover:text-[#183C2B]">
                      Explore {collection.name} →
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}

          </div>

          {/* Closing Statement */}
          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.3,
            }}
            transition={{
              duration: 0.8,
            }}
            className="mt-24 border-t border-[#183C2B]/10 pt-10 sm:mt-32 sm:pt-12"
          >
            <p className="max-w-3xl text-3xl font-medium leading-tight tracking-[-0.04em] sm:text-5xl">
              Different spaces.
              <br />
              Same slower way of living.
            </p>
          </motion.div>

        </div>
      </section>
    </main>
  );
};

export default CollectionsPage;