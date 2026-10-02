
"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import Navbar from "@/components/Navbar";

const AboutPage = () => {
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
            About VERDE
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
            Things worth
            <br />
            living with.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.35,
              ease: "easeOut",
            }}
            className="mt-8 max-w-2xl text-base leading-8 text-[#183C2B]/65 sm:text-lg"
          >
            VERDE creates everyday objects with a focus on
            thoughtful design, honest materials, and lasting forms.
          </motion.p>
        </div>
      </section>

      {/* Story Image */}
      <section className="px-4 pb-20 sm:px-6 sm:pb-28">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.94,
              y: 30,
            }}
            whileInView={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group overflow-hidden rounded-[2rem] sm:rounded-[2.5rem]"
          >
            <motion.img
              src="/products/verde-story.jpg"
              alt="VERDE handcrafted object"
              whileHover={{ scale: 1.04 }}
              transition={{
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="aspect-[16/9] h-full w-full object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="px-4 py-20 sm:px-6 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 md:grid-cols-[1fr_1fr] md:gap-20">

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
                Our Philosophy
              </p>

              <h2 className="mt-5 max-w-xl text-4xl font-medium leading-tight tracking-[-0.04em] sm:text-5xl md:text-6xl">
                Slow things
                <br />
                deserve more thought.
              </h2>
            </motion.div>

            <motion.div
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
              className="max-w-xl text-base leading-8 text-[#183C2B]/65"
            >
              <p>
                We live surrounded by objects. Some disappear
                into the background. Others become part of our
                routines, our memories, and the spaces we call home.
              </p>

              <p className="mt-6">
                VERDE exists to make more of the second kind.
                Objects that feel considered without feeling precious.
                Useful without being ordinary.
              </p>

              <p className="mt-6">
                We are interested in materials that feel good to
                touch, forms that don't need to follow trends, and
                products that become more personal through use.
              </p>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="px-4 py-20 sm:px-6 sm:py-28">
        <div className="mx-auto max-w-7xl">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{
              once: true,
              amount: 0.3,
            }}
            transition={{
              duration: 0.8,
            }}
            className="border-t border-[#183C2B]/10 pt-8"
          >
            <p className="text-xs uppercase tracking-[0.25em] text-[#183C2B]/50">
              What We Value
            </p>
          </motion.div>

          <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
              transition={{ duration: 0.7 }}
              className="border-t border-[#183C2B]/10 pt-6"
            >
              <span className="text-sm text-[#183C2B]/40">
                01
              </span>

              <h3 className="mt-6 text-2xl font-medium tracking-[-0.03em]">
                Thoughtful Design
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#183C2B]/60">
                Every detail should have a reason. We prefer
                clarity, balance, and forms that remain useful
                long after the first impression.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
              transition={{
                duration: 0.7,
                delay: 0.1,
              }}
              className="border-t border-[#183C2B]/10 pt-6"
            >
              <span className="text-sm text-[#183C2B]/40">
                02
              </span>

              <h3 className="mt-6 text-2xl font-medium tracking-[-0.03em]">
                Honest Materials
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#183C2B]/60">
                We value natural textures, tactile surfaces,
                and materials that develop character rather
                than simply trying to look new forever.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
              transition={{
                duration: 0.7,
                delay: 0.2,
              }}
              className="border-t border-[#183C2B]/10 pt-6"
            >
              <span className="text-sm text-[#183C2B]/40">
                03
              </span>

              <h3 className="mt-6 text-2xl font-medium tracking-[-0.03em]">
                Made to Stay
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#183C2B]/60">
                We aren't interested in objects designed only
                for the moment. VERDE is about pieces that can
                quietly stay with you for years.
              </p>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="px-4 pb-24 pt-20 sm:px-6 sm:pb-32 sm:pt-28">
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.96,
          }}
          whileInView={{
            opacity: 1,
            scale: 1,
          }}
          viewport={{
            once: true,
            amount: 0.3,
          }}
          transition={{
            duration: 0.9,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mx-auto max-w-5xl rounded-[2rem] bg-[#183C2B] px-6 py-16 text-center text-[#F3F0DF] sm:rounded-[2.5rem] sm:px-12 sm:py-20"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-[#F3F0DF]/50">
            The VERDE Idea
          </p>

          <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-medium leading-tight tracking-[-0.04em] sm:text-5xl md:text-6xl">
            Objects for a
            <br />
            slower everyday.
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-[#F3F0DF]/60">
            Less noise. More intention. Things that quietly
            become part of how you live.
          </p>

          <Link
            href="/products"
            className="mt-9 inline-flex rounded-full bg-[#F3F0DF] px-7 py-3.5 text-sm font-medium text-[#183C2B] transition duration-300 hover:bg-[#D4D3B8]"
          >
            Explore VERDE →
          </Link>
        </motion.div>
      </section>
    </main>
  );
};

export default AboutPage;
