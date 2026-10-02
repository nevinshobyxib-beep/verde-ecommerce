"use client";

import { motion } from "framer-motion";

const BrandStory = () => {
  return (
    <section className="px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl">

        {/* Section Label */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.7,
            ease: "easeOut",
          }}
          className="text-sm uppercase tracking-[0.3em] text-[#183C2B]/50"
        >
          Our Story
        </motion.p>

        {/* Main Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.9,
            delay: 0.1,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mt-5 max-w-4xl text-5xl font-medium leading-[0.98] tracking-[-0.05em] sm:text-6xl md:text-7xl"
        >
          Made slowly.
          <br />
          Made to stay.
        </motion.h2>

        {/* Story Content */}
        <div className="mt-8 grid items-center gap-14 md:grid-cols-[1fr_420px] md:gap-20">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.8,
              ease: "easeOut",
            }}
            className="max-w-xl"
          >
            <p className="text-lg leading-8 text-[#183C2B]/70">
              VERDE was created around a simple idea: the things
              we use every day deserve more thought.
            </p>

            <p className="mt-6 text-base leading-7 text-[#183C2B]/60">
              We look for honest materials, timeless forms, and
              objects that become more meaningful through use.
              Nothing unnecessary. Nothing made simply to be replaced.
            </p>

            <a
              href="/about"
              className="mt-8 inline-flex rounded-full bg-[#183C2B] px-7 py-3.5 text-sm font-medium text-[#F3F0DF] transition duration-300 hover:bg-[#3F6548]"
            >
              About VERDE →
            </a>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.9,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="w-full overflow-hidden rounded-[2rem] bg-[#D4D3B8]"
          >
            <img
              src="/products/verde-story.jpg"
              alt="VERDE handcrafted object"
              className="aspect-[4/5] h-full w-full object-cover transition duration-700 hover:scale-105"
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default BrandStory;