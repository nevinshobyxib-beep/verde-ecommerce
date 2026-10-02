
"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import Navbar from "@/components/Navbar";
import { journalPosts } from "@/data/journalPosts";

const JournalPage = () => {
  const featuredPost = journalPosts[0];
  const latestPosts = journalPosts.slice(1);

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
            The VERDE Journal
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.9,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-5 max-w-5xl text-5xl font-medium leading-[0.95] tracking-[-0.05em] sm:text-7xl md:text-8xl"
          >
            Notes on slower
            <br />
            everyday living.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.3,
            }}
            className="mt-8 max-w-2xl text-base leading-8 text-[#183C2B]/65 sm:text-lg"
          >
            Stories about design, materials, spaces, and the
            quiet rituals that make everyday life meaningful.
          </motion.p>
        </div>
      </section>

      {/* Featured Post */}
      <section className="px-4 pb-20 sm:px-6 sm:pb-28">
        <div className="mx-auto max-w-7xl">
          <Link
            href={`/journal/${featuredPost.slug}`}
            className="group block"
          >
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.95,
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
              className="relative overflow-hidden rounded-[2rem] sm:rounded-[2.5rem]"
            >
              <motion.img
                src={featuredPost.image}
                alt={featuredPost.title}
                whileHover={{ scale: 1.04 }}
                transition={{
                  duration: 0.8,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="aspect-[16/9] h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-black/15 transition duration-500 group-hover:bg-black/5" />

              <div className="absolute bottom-5 left-5 right-5 sm:bottom-8 sm:left-8 sm:right-8">
                <div className="max-w-2xl rounded-[1.5rem] bg-[#F3F0DF]/85 p-5 backdrop-blur-md sm:p-7">
                  <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.2em] text-[#183C2B]/50">
                    <span>{featuredPost.category}</span>
                    <span>·</span>
                    <span>{featuredPost.date}</span>
                  </div>

                  <h2 className="mt-3 text-2xl font-medium tracking-[-0.03em] sm:text-4xl">
                    {featuredPost.title}
                  </h2>

                  <p className="mt-3 max-w-xl text-sm leading-6 text-[#183C2B]/60 sm:text-base">
                    {featuredPost.description}
                  </p>

                  <span className="mt-5 inline-flex text-sm text-[#183C2B]/60 transition group-hover:text-[#183C2B]">
                    Read story →
                  </span>
                </div>
              </div>
            </motion.div>
          </Link>
        </div>
      </section>

      {/* Latest Stories */}
      <section className="px-4 pb-24 sm:px-6 sm:pb-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 border-t border-[#183C2B]/10 pt-8">
            <p className="text-xs uppercase tracking-[0.25em] text-[#183C2B]/50">
              Latest Stories
            </p>

            <h2 className="mt-4 text-3xl font-medium tracking-[-0.03em] sm:text-4xl">
              From the journal
            </h2>
          </div>

          <div className="grid gap-10 md:grid-cols-2">
            {latestPosts.map((post, index) => (
              <motion.article
                key={post.id}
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
                  href={`/journal/${post.slug}`}
                  className="group block"
                >
                  <div className="overflow-hidden rounded-[2rem] bg-[#D4D3B8]">
                    <motion.img
                      src={post.image}
                      alt={post.title}
                      whileHover={{ scale: 1.05 }}
                      transition={{
                        duration: 0.8,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="aspect-[4/3] h-full w-full object-cover"
                    />
                  </div>

                  <div className="mt-5">
                    <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.2em] text-[#183C2B]/45">
                      <span>{post.category}</span>
                      <span>·</span>
                      <span>{post.date}</span>
                    </div>

                    <h3 className="mt-3 text-2xl font-medium tracking-[-0.03em]">
                      {post.title}
                    </h3>

                    <p className="mt-3 max-w-lg text-sm leading-7 text-[#183C2B]/60">
                      {post.description}
                    </p>

                    <span className="mt-4 inline-block text-sm text-[#183C2B]/50 transition group-hover:text-[#183C2B]">
                      Read story →
                    </span>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="px-4 pb-24 sm:px-6 sm:pb-32">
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
          className="mx-auto max-w-7xl border-t border-[#183C2B]/10 pt-10"
        >
          <p className="max-w-3xl text-3xl font-medium leading-tight tracking-[-0.04em] sm:text-5xl">
            Good objects don't just fill a space.
            <br />
            They become part of it.
          </p>
        </motion.div>
      </section>
    </main>
  );
};

export default JournalPage;
