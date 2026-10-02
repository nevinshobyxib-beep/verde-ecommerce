
"use client";

import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">
      {/* Soft background glow */}

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: 1.2,
          ease: "easeOut",
        }}
        className="absolute left-[-120px] top-1/4 h-80 w-80 rounded-full bg-[#D4D3B8]/30 blur-3xl"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: 1.4,
          delay: 0.2,
          ease: "easeOut",
        }}
        className="absolute bottom-[-120px] right-[-80px] h-96 w-96 rounded-full bg-[#596044]/20 blur-3xl"
      />

      {/* Hero content */}

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        {/* Small label */}

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            delay: 0.2,
          }}
          className="mb-6 text-sm uppercase tracking-[0.35em] text-[#183C2B]/70"
        >
          VERDE — Everyday Objects
        </motion.p>

        {/* Main heading */}

        <motion.h1
          initial={{ opacity: 0, y: 50 }}   
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.9,
            delay: 0.35,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="text-6xl font-medium leading-[0.95] tracking-[-0.05em] sm:text-7xl md:text-8xl"
        >
          Objects for
          <br />
          a slower everyday.
        </motion.h1>

        {/* Description */}

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.55,
            ease: "easeOut",
          }}
          className="mx-auto mt-8 max-w-xl text-base leading-7 text-[#183C2B]/70 sm:text-lg"
        >
          Thoughtfully designed pieces made to bring simplicity,
          character, and beauty into everyday life.
        </motion.p>

        {/* Buttons */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.75,
            ease: "easeOut",
          }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <button className="rounded-full bg-[#183C2B] px-8 py-4 text-sm font-medium text-[#F3F0DF] transition duration-300 hover:bg-[#3F6548]">
            Explore Collection
          </button>

          <button className="rounded-full border border-[#183C2B]/20 px-8 py-4 text-sm font-medium text-[#183C2B] transition duration-300 hover:bg-[#F3F0DF]/40">
            Discover VERDE
          </button>
        </motion.div>
      </div>

      {/* Bottom information */}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: 1,
          delay: 1.2,
        }}
        className="absolute bottom-8 left-6 right-6 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-[#183C2B]/50"
      >
        <span>New Collection</span>

        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          Scroll to explore ↓
        </motion.span>
      </motion.div>
    </section>
  );
};

export default Hero;
