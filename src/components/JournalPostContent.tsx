"use client";

import Link from "next/link";
import { motion } from "framer-motion";

type JournalPost = {
  title: string;
  category: string;
  date: string;
  description: string;
  image: string;
  content: string[];
  slug: string;
};

type JournalPostContentProps = {
  post: JournalPost;
};

const JournalPostContent = ({
  post,
}: JournalPostContentProps) => {
  return (
    <main className="min-h-screen bg-[#B7B89A] text-[#183C2B]">
      {/* Header */}
      <section className="px-4 pb-16 pt-32 sm:px-6 sm:pb-20 sm:pt-40">
        <div className="mx-auto max-w-5xl">

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <Link
              href="/journal"
              className="group inline-flex items-center gap-3 text-sm text-[#183C2B]/50 transition hover:text-[#183C2B]"
            >
              <span className="transition-transform duration-300 group-hover:-translate-x-1">
                ←
              </span>

              Back to Journal
            </Link>

            <div className="mt-12 flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.2em] text-[#183C2B]/45">
              <span>{post.category}</span>
              <span>·</span>
              <span>{post.date}</span>
            </div>

            <h1 className="mt-5 max-w-4xl text-5xl font-medium leading-[0.95] tracking-[-0.05em] sm:text-7xl md:text-8xl">
              {post.title}
            </h1>

            <p className="mt-8 max-w-2xl text-base leading-8 text-[#183C2B]/65 sm:text-lg">
              {post.description}
            </p>
          </motion.div>

          {/* Article Image */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.95,
              y: 30,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            transition={{
              duration: 1,
              delay: 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group mt-12 overflow-hidden rounded-[2rem] sm:mt-16 sm:rounded-[2.5rem]"
          >
            <motion.img
              src={post.image}
              alt={post.title}
              initial={{ scale: 1.06 }}
              animate={{ scale: 1 }}
              transition={{
                duration: 1.3,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="aspect-[16/9] h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />
          </motion.div>
        </div>
      </section>

      {/* Article */}
      <section className="px-4 pb-24 sm:px-6 sm:pb-32">
        <div className="mx-auto max-w-3xl">

          <motion.article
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
              amount: 0.2,
            }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {post.content.map((paragraph, index) => (
              <p
                key={index}
                className={`text-lg leading-9 text-[#183C2B]/70 sm:text-xl sm:leading-10 ${
                  index > 0 ? "mt-7" : ""
                }`}
              >
                {paragraph}
              </p>
            ))}
          </motion.article>

          {/* Article Footer */}
          <motion.div
            initial={{
              opacity: 0,
              y: 20,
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
              duration: 0.7,
            }}
            className="mt-16 border-t border-[#183C2B]/10 pt-8"
          >
            <Link
              href="/journal"
              className="group inline-flex items-center gap-3 text-sm text-[#183C2B]/55 transition hover:text-[#183C2B]"
            >
              <span className="transition-transform duration-300 group-hover:-translate-x-1">
                ←
              </span>

              Read more from the Journal
            </Link>
          </motion.div>

        </div>
      </section>
    </main>
  );
};

export default JournalPostContent;