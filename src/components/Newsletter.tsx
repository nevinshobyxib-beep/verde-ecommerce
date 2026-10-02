"use client";

import { motion } from "framer-motion";

const Newsletter = () => {
  return (
    <section className="px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.9,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="rounded-[2rem] bg-[#183C2B] px-6 py-16 text-center sm:px-12 sm:py-20"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-[#F3F0DF]/50">
            Stay in the loop
          </p>

          <h2 className="mx-auto mt-5 max-w-2xl text-4xl font-medium leading-tight tracking-[-0.04em] text-[#F3F0DF] sm:text-5xl md:text-6xl">
            Objects, stories,
            <br />
            and slower living.
          </h2>

          <p className="mx-auto mt-6 max-w-lg text-base leading-7 text-[#F3F0DF]/65">
            Join the VERDE journal for new collections, thoughtful
            objects, and occasional notes from our studio.
          </p>

          <form className="mx-auto mt-10 flex max-w-xl flex-col gap-3 sm:flex-row">
            <input
              type="email"
              placeholder="Your email address"
              className="min-h-14 flex-1 rounded-full border border-[#F3F0DF]/15 bg-[#F3F0DF]/10 px-6 text-sm text-[#F3F0DF] outline-none placeholder:text-[#F3F0DF]/40 focus:border-[#F3F0DF]/40"
            />

            <button
              type="submit"
              className="min-h-14 rounded-full bg-[#F3F0DF] px-7 text-sm font-medium text-[#183C2B] transition duration-300 hover:bg-[#D4D3B8]"
            >
              Subscribe →
            </button>
          </form>
        </motion.div>

      </div>
    </section>
  );
};

export default Newsletter;