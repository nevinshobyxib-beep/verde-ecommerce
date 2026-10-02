
"use client";

import { motion } from "framer-motion";

const EditorialSection = () => {
  return (
    <section className="px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl">

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{
            duration: 1,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="overflow-hidden rounded-[2rem] bg-[#D4D3B8]"
        >
          <img
            src="/products/verde-editorial.jpg"
            alt="Oak Desk Tray"
            className="h-[60vh] w-full object-cover transition duration-700 hover:scale-105"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.8,
            delay: 0.2,
            ease: "easeOut",
          }}
          className="mt-16 max-w-3xl"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-[#183C2B]/50">
            The VERDE Philosophy
          </p>

          <h2 className="mt-5 text-4xl font-medium leading-[1.05] tracking-[-0.04em] sm:text-5xl md:text-6xl">
            We believe everyday
            <br />
            objects should age
            <br />
            with us.
          </h2>

          <p className="mt-7 max-w-xl text-base leading-7 text-[#183C2B]/70 sm:text-lg">
            Designed slowly. Made thoughtfully. Used every day.
            VERDE creates objects that become part of the rituals
            that make everyday life meaningful.
          </p>
        </motion.div>

      </div>
    </section>
  );
};

export default EditorialSection;
