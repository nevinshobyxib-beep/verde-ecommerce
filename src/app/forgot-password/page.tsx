"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

import Navbar from "@/components/Navbar";

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Enter a valid email address.");
      return;
    }

    setError("");
    setIsSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-[#B7B89A] text-[#183C2B]">
      <Navbar />

      <section className="flex min-h-screen items-center justify-center px-4 pb-16 pt-32 sm:px-6 sm:pt-36">
        <div className="w-full max-w-md">

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="text-center"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-[#183C2B]/50">
              Account Recovery
            </p>

            <h1 className="mt-5 text-5xl font-medium tracking-[-0.05em] sm:text-6xl">
              Forgot your password?
            </h1>

            <p className="mx-auto mt-5 max-w-sm text-sm leading-6 text-[#183C2B]/60">
              Enter your email and we'll send you instructions
              to reset your password.
            </p>
          </motion.div>

          {/* Card */}
          <motion.div
            initial={{
              opacity: 0,
              y: 40,
              scale: 0.97,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            transition={{
              duration: 0.8,
              delay: 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-10 rounded-[2rem] bg-[#F3F0DF]/35 p-6 sm:p-8"
          >
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-center"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#183C2B] text-xl text-[#F3F0DF]">
                  ✓
                </div>

                <h2 className="mt-6 text-2xl font-medium">
                  Check your inbox.
                </h2>

                <p className="mt-4 text-sm leading-6 text-[#183C2B]/60">
                  If an account exists for{" "}
                  <span className="font-medium text-[#183C2B]">
                    {email}
                  </span>
                  , reset instructions will be sent there.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setIsSubmitted(false);
                    setEmail("");
                  }}
                  className="mt-7 text-sm font-medium transition hover:opacity-60"
                >
                  Try another email
                </button>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="space-y-5"
              >
                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-xs uppercase tracking-[0.2em] text-[#183C2B]/50"
                  >
                    Email
                  </label>

                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      setError("");
                    }}
                    placeholder="you@example.com"
                    className={`w-full rounded-2xl border bg-[#F3F0DF]/40 px-5 py-4 text-sm outline-none transition placeholder:text-[#183C2B]/35 focus:bg-[#F3F0DF]/55 ${
                      error
                        ? "border-red-700/50"
                        : "border-[#183C2B]/10 focus:border-[#183C2B]/30"
                    }`}
                  />

                  {error && (
                    <motion.p
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-2 text-xs text-red-700"
                    >
                      {error}
                    </motion.p>
                  )}
                </div>

                {/* Submit */}
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full rounded-full bg-[#183C2B] px-8 py-4 text-sm font-medium text-[#F3F0DF] transition duration-300 hover:bg-[#3F6548]"
                >
                  Send Reset Link →
                </motion.button>
              </form>
            )}

            {/* Back to Login */}
            <div className="mt-8 border-t border-[#183C2B]/10 pt-6 text-center">
              <Link
                href="/login"
                className="text-sm font-medium transition hover:opacity-60"
              >
                ← Back to Sign In
              </Link>
            </div>
          </motion.div>

        </div>
      </section>
    </main>
  );
};

export default ForgotPasswordPage;
