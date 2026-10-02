
"use client";

import { useState } from "react";

import Link from "next/link";

import { useRouter } from "next/navigation";

import { motion } from "framer-motion";

import Navbar from "@/components/Navbar";

type LoginForm = {
  email: string;
  password: string;
};

const LoginPage = () => {
  const router = useRouter();

  const [form, setForm] = useState<LoginForm>({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (
    field: keyof LoginForm,
    value: string
  ) => {
    setForm((currentForm) => ({
      ...currentForm,
      [field]: value,
    }));

    setError("");
  };

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setError("");

    if (!form.email.trim() || !form.password.trim()) {
      setError(
        "Please enter your email and password."
      );

      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch(
        "/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: form.email,
            password: form.password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(
          data.message ||
            "Unable to sign in. Please try again."
        );

        return;
      }

      router.push("/");

      router.refresh();
    } catch (error) {
      console.error(
        "Login request failed:",
        error
      );

      setError(
        "Unable to connect to the server. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#B7B89A] text-[#183C2B]">
      <Navbar />

      <section className="flex min-h-screen items-center justify-center px-4 pb-16 pt-32 sm:px-6 sm:pt-36">
        <div className="w-full max-w-md">

          {/* Header */}
          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="text-center"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-[#183C2B]/50">
              Welcome Back
            </p>

            <h1 className="mt-5 text-5xl font-medium tracking-[-0.05em] sm:text-6xl">
              Sign in to VERDE.
            </h1>

            <p className="mx-auto mt-5 max-w-sm text-sm leading-6 text-[#183C2B]/60">
              Access your orders, saved objects, and account details.
            </p>
          </motion.div>

          {/* Login Card */}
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
                  value={form.email}
                  onChange={(event) =>
                    handleChange(
                      "email",
                      event.target.value
                    )
                  }
                  placeholder="you@example.com"
                  disabled={isLoading}
                  className="w-full rounded-2xl border border-[#183C2B]/10 bg-[#F3F0DF]/40 px-5 py-4 text-sm outline-none transition placeholder:text-[#183C2B]/35 focus:border-[#183C2B]/30 focus:bg-[#F3F0DF]/55 disabled:cursor-not-allowed disabled:opacity-60"
                />
              </div>

              {/* Password */}
              <div>
                <div className="mb-2 flex items-center justify-between">

                  <label
                    htmlFor="password"
                    className="block text-xs uppercase tracking-[0.2em] text-[#183C2B]/50"
                  >
                    Password
                  </label>

                  <Link
                    href="/forgot-password"
                    className="text-xs text-[#183C2B]/50 transition hover:text-[#183C2B]"
                  >
                    Forgot password?
                  </Link>

                </div>

                <input
                  id="password"
                  type="password"
                  value={form.password}
                  onChange={(event) =>
                    handleChange(
                      "password",
                      event.target.value
                    )
                  }
                  placeholder="••••••••"
                  disabled={isLoading}
                  className="w-full rounded-2xl border border-[#183C2B]/10 bg-[#F3F0DF]/40 px-5 py-4 text-sm outline-none transition placeholder:text-[#183C2B]/35 focus:border-[#183C2B]/30 focus:bg-[#F3F0DF]/55 disabled:cursor-not-allowed disabled:opacity-60"
                />
              </div>

              {/* Error */}
              {error && (
                <motion.p
                  initial={{
                    opacity: 0,
                    y: -5,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  className="text-sm text-red-700"
                >
                  {error}
                </motion.p>
              )}

              {/* Submit */}
              <motion.button
                whileTap={{
                  scale: isLoading ? 1 : 0.98,
                }}
                type="submit"
                disabled={isLoading}
                className="flex w-full items-center justify-center rounded-full bg-[#183C2B] px-8 py-4 text-sm font-medium text-[#F3F0DF] transition duration-300 hover:bg-[#3F6548] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isLoading ? (
                  <>
                    <span className="mr-3 h-4 w-4 animate-spin rounded-full border-2 border-[#F3F0DF]/30 border-t-[#F3F0DF]" />

                    Signing In...
                  </>
                ) : (
                  "Sign In →"
                )}
              </motion.button>

            </form>

            {/* Register */}
            <div className="mt-8 border-t border-[#183C2B]/10 pt-6 text-center">

              <p className="text-sm text-[#183C2B]/55">
                Don't have a VERDE account?
              </p>

              <Link
                href="/register"
                className="mt-2 inline-block text-sm font-medium text-[#183C2B] transition hover:opacity-60"
              >
                Create an account →
              </Link>

            </div>
          </motion.div>

          {/* Bottom Link */}
          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              duration: 0.7,
              delay: 0.5,
            }}
            className="mt-8 text-center"
          >
            <Link
              href="/products"
              className="text-xs uppercase tracking-[0.2em] text-[#183C2B]/45 transition hover:text-[#183C2B]"
            >
              Continue browsing →
            </Link>
          </motion.div>

        </div>
      </section>
    </main>
  );
};

export default LoginPage;
