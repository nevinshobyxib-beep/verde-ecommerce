
"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const CollectionsSection = () => {
  return (
    <section className="relative overflow-hidden px-5 py-24 sm:px-6 sm:py-32 lg:py-40">
      {/* Soft background detail */}
      <div className="pointer-events-none absolute left-[-120px] top-20 h-72 w-72 rounded-full bg-[#F3F0DF]/30 blur-3xl" />

      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mb-14 sm:mb-16"
        >
          <p className="text-[10px] font-medium uppercase tracking-[0.32em] text-[#183C2B]/50 sm:text-xs">
            Collections
          </p>

          <h2 className="mt-4 max-w-2xl font-serif text-4xl leading-[1.05] tracking-[-0.04em] text-[#183C2B] sm:text-5xl lg:text-6xl">
            Objects for every ritual.
          </h2>

          <p className="mt-5 max-w-lg text-sm leading-7 text-[#183C2B]/55 sm:text-base">
            Thoughtfully chosen pieces for the spaces and moments that make up
            everyday life.
          </p>
        </motion.div>

        {/* Editorial Layout */}
        <div className="grid gap-10 md:grid-cols-12 md:items-start lg:gap-12">
          {/* HOME */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.9,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="md:col-span-7"
          >
            <Link href="/collections/home" className="group block">
              <div className="relative overflow-hidden rounded-[2rem] bg-[#D4D3B8] shadow-[0_18px_50px_rgba(24,60,43,0.06)]">
                <motion.div
                  whileHover={{ scale: 1.035 }}
                  transition={{
                    duration: 0.8,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="aspect-[4/3]"
                >
                  <img
                    src="/products/verde-home.jpg"
                    alt="VERDE Home collection"
                    className="h-full w-full object-cover"
                  />
                </motion.div>

                {/* Image overlay */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#183C2B]/20 via-transparent to-transparent opacity-70" />

                {/* Floating glass label */}
                <motion.div
                  initial={false}
                  whileHover={{ y: -4 }}
                  transition={{
                    duration: 0.4,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/25 bg-[#F4F1E6]/30 px-5 py-4 backdrop-blur-md"
                >
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <p className="text-[9px] uppercase tracking-[0.25em] text-[#183C2B]/55">
                        Collection 01
                      </p>

                      <h3 className="mt-1 font-serif text-2xl text-[#183C2B]">
                        Home
                      </h3>
                    </div>

                    <motion.span
                      whileHover={{ x: 4, y: -2 }}
                      transition={{
                        duration: 0.3,
                        ease: "easeOut",
                      }}
                      className="text-sm text-[#183C2B]/65"
                    >
                      ↗
                    </motion.span>
                  </div>
                </motion.div>
              </div>

              <div className="mt-5 flex items-center justify-between px-1">
                <p className="max-w-sm text-sm leading-6 text-[#183C2B]/55">
                  Objects that bring warmth, balance, and quiet character into
                  your space.
                </p>

                <span className="hidden text-[10px] font-medium uppercase tracking-[0.18em] text-[#183C2B]/45 transition-colors duration-300 group-hover:text-[#183C2B] sm:block">
                  Explore
                </span>
              </div>
            </Link>
          </motion.div>

          {/* RIGHT SIDE */}
          <div className="flex flex-col gap-10 md:col-span-5 md:pt-20">
            {/* DESK */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.9,
                delay: 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <Link href="/collections/desk" className="group block">
                <div className="relative overflow-hidden rounded-[2rem] bg-[#D4D3B8] shadow-[0_18px_50px_rgba(24,60,43,0.05)]">
                  <motion.div
                    whileHover={{ scale: 1.035 }}
                    transition={{
                      duration: 0.8,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="aspect-[4/3]"
                  >
                    <img
                      src="/products/verde-desk.jpg"
                      alt="VERDE Desk collection"
                      className="h-full w-full object-cover"
                    />
                  </motion.div>

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#183C2B]/20 via-transparent to-transparent opacity-70" />

                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{
                      duration: 0.4,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/25 bg-[#F4F1E6]/30 px-5 py-4 backdrop-blur-md"
                  >
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <p className="text-[9px] uppercase tracking-[0.25em] text-[#183C2B]/55">
                          Collection 02
                        </p>

                        <h3 className="mt-1 font-serif text-2xl text-[#183C2B]">
                          Desk
                        </h3>
                      </div>

                      <motion.span
                        whileHover={{ x: 4, y: -2 }}
                        transition={{
                          duration: 0.3,
                          ease: "easeOut",
                        }}
                        className="text-sm text-[#183C2B]/65"
                      >
                        ↗
                      </motion.span>
                    </div>
                  </motion.div>
                </div>

                <div className="mt-5 flex items-center justify-between px-1">
                  <p className="max-w-sm text-sm leading-6 text-[#183C2B]/55">
                    Calm, functional pieces designed to make work feel more
                    considered.
                  </p>

                  <span className="hidden text-[10px] font-medium uppercase tracking-[0.18em] text-[#183C2B]/45 transition-colors duration-300 group-hover:text-[#183C2B] sm:block">
                    Explore
                  </span>
                </div>
              </Link>
            </motion.div>

            {/* TABLE */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.9,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <Link href="/collections/table" className="group block">
                <div className="relative overflow-hidden rounded-[2rem] bg-[#D4D3B8] shadow-[0_18px_50px_rgba(24,60,43,0.05)]">
                  <motion.div
                    whileHover={{ scale: 1.035 }}
                    transition={{
                      duration: 0.8,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="aspect-[4/3]"
                  >
                    <img
                      src="/products/verde-table.jpg"
                      alt="VERDE Table collection"
                      className="h-full w-full object-cover"
                    />
                  </motion.div>

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#183C2B]/20 via-transparent to-transparent opacity-70" />

                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{
                      duration: 0.4,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/25 bg-[#F4F1E6]/30 px-5 py-4 backdrop-blur-md"
                  >
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <p className="text-[9px] uppercase tracking-[0.25em] text-[#183C2B]/55">
                          Collection 03
                        </p>

                        <h3 className="mt-1 font-serif text-2xl text-[#183C2B]">
                          Table
                        </h3>
                      </div>

                      <motion.span
                        whileHover={{ x: 4, y: -2 }}
                        transition={{
                          duration: 0.3,
                          ease: "easeOut",
                        }}
                        className="text-sm text-[#183C2B]/65"
                      >
                        ↗
                      </motion.span>
                    </div>
                  </motion.div>
                </div>

                <div className="mt-5 flex items-center justify-between px-1">
                  <p className="max-w-sm text-sm leading-6 text-[#183C2B]/55">
                    Pieces made for gathering, sharing, and the rituals around
                    the table.
                  </p>

                  <span className="hidden text-[10px] font-medium uppercase tracking-[0.18em] text-[#183C2B]/45 transition-colors duration-300 group-hover:text-[#183C2B] sm:block">
                    Explore
                  </span>
                </div>
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Bottom editorial line */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.8,
            delay: 0.15,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mt-16 flex items-center justify-between border-t border-[#183C2B]/10 pt-6"
        >
          <p className="text-[10px] uppercase tracking-[0.25em] text-[#183C2B]/40">
            Designed for the everyday
          </p>

          <Link
            href="/products"
            className="group flex items-center gap-2 text-xs font-medium text-[#183C2B]"
          >
            <span className="border-b border-[#183C2B]/25 pb-1 transition-colors duration-300 group-hover:border-[#183C2B]">
              View all objects
            </span>

            <motion.span
              whileHover={{ x: 4 }}
              transition={{
                duration: 0.3,
                ease: "easeOut",
              }}
            >
              →
            </motion.span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default CollectionsSection;
