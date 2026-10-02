"use client";

import { useState } from "react";

import Link from "next/link";

import { motion } from "framer-motion";

import Navbar from "@/components/Navbar";

type RegisterForm = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
};

type FormErrors = Partial<
  Record<keyof RegisterForm, string>
>;

const RegisterPage = () => {
  const [form, setForm] = useState<RegisterForm>({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});

  const [serverError, setServerError] = useState("");

  const [isLoading, setIsLoading] = useState(false);

  const [isRegistered, setIsRegistered] = useState(false);

  const handleChange = (
    field: keyof RegisterForm,
    value: string
  ) => {
    setForm((currentForm) => ({
      ...currentForm,
      [field]: value,
    }));

    setErrors((currentErrors) => ({
      ...currentErrors,
      [field]: "",
    }));

    setServerError("");
  };

  const validateForm = () => {
    const newErrors: FormErrors = {};

    if (!form.firstName.trim()) {
      newErrors.firstName =
        "First name is required.";
    }

    if (!form.lastName.trim()) {
      newErrors.lastName =
        "Last name is required.";
    }

    if (!form.email.trim()) {
      newErrors.email =
        "Email is required.";
    } else if (
      !/\S+@\S+\.\S+/.test(form.email)
    ) {
      newErrors.email =
        "Enter a valid email address.";
    }

    if (!form.password) {
      newErrors.password =
        "Password is required.";
    } else if (
      form.password.length < 8
    ) {
      newErrors.password =
        "Password must be at least 8 characters.";
    }

    if (!form.confirmPassword) {
      newErrors.confirmPassword =
        "Please confirm your password.";
    } else if (
      form.password !==
      form.confirmPassword
    ) {
      newErrors.confirmPassword =
        "Passwords do not match.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setServerError("");

    const isValid = validateForm();

    if (!isValid) {
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch(
        "/api/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            firstName: form.firstName,
            lastName: form.lastName,
            email: form.email,
            password: form.password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setServerError(
          data.message ||
            "Unable to create your account."
        );

        return;
      }

      setIsRegistered(true);
    } catch (error) {
      console.error(
        "Registration request failed:",
        error
      );

      setServerError(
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

        <div className="w-full max-w-lg">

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
              Welcome to VERDE
            </p>

            <h1 className="mt-5 text-5xl font-medium tracking-[-0.05em] sm:text-6xl">
              Create your account.
            </h1>

            <p className="mx-auto mt-5 max-w-sm text-sm leading-6 text-[#183C2B]/60">
              Save your favorite objects, manage your orders,
              and make checkout easier.
            </p>
          </motion.div>

          {/* Register Card */}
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

            {isRegistered ? (
              <motion.div
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.6,
                }}
                className="text-center"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#183C2B] text-xl text-[#F3F0DF]">
                  ✓
                </div>

                <p className="mt-7 text-xs uppercase tracking-[0.25em] text-[#183C2B]/50">
                  Account Created
                </p>

                <h2 className="mt-4 text-3xl font-medium tracking-[-0.03em]">
                  Welcome to VERDE.
                </h2>

                <p className="mx-auto mt-4 max-w-sm text-sm leading-6 text-[#183C2B]/60">
                  Your account has been created successfully.
                  You can now sign in to continue.
                </p>

                <Link
                  href="/login"
                  className="mt-8 inline-flex rounded-full bg-[#183C2B] px-7 py-3.5 text-sm font-medium text-[#F3F0DF] transition duration-300 hover:bg-[#3F6548]"
                >
                  Continue to Sign In →
                </Link>
              </motion.div>
            ) : (
              <>
                <form
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >

                  {/* Name */}
                  <div className="grid gap-5 sm:grid-cols-2">

                    {/* First Name */}
                    <div>
                      <label
                        htmlFor="firstName"
                        className="mb-2 block text-xs uppercase tracking-[0.2em] text-[#183C2B]/50"
                      >
                        First Name
                      </label>

                      <input
                        id="firstName"
                        type="text"
                        value={form.firstName}
                        onChange={(event) =>
                          handleChange(
                            "firstName",
                            event.target.value
                          )
                        }
                        placeholder="John"
                        disabled={isLoading}
                        className={`w-full rounded-2xl border bg-[#F3F0DF]/40 px-5 py-4 text-sm outline-none transition placeholder:text-[#183C2B]/35 focus:bg-[#F3F0DF]/55 disabled:cursor-not-allowed disabled:opacity-60 ${
                          errors.firstName
                            ? "border-red-700/50"
                            : "border-[#183C2B]/10 focus:border-[#183C2B]/30"
                        }`}
                      />

                      {errors.firstName && (
                        <p className="mt-2 text-xs text-red-700">
                          {errors.firstName}
                        </p>
                      )}
                    </div>

                    {/* Last Name */}
                    <div>
                      <label
                        htmlFor="lastName"
                        className="mb-2 block text-xs uppercase tracking-[0.2em] text-[#183C2B]/50"
                      >
                        Last Name
                      </label>

                      <input
                        id="lastName"
                        type="text"
                        value={form.lastName}
                        onChange={(event) =>
                          handleChange(
                            "lastName",
                            event.target.value
                          )
                        }
                        placeholder="Doe"
                        disabled={isLoading}
                        className={`w-full rounded-2xl border bg-[#F3F0DF]/40 px-5 py-4 text-sm outline-none transition placeholder:text-[#183C2B]/35 focus:bg-[#F3F0DF]/55 disabled:cursor-not-allowed disabled:opacity-60 ${
                          errors.lastName
                            ? "border-red-700/50"
                            : "border-[#183C2B]/10 focus:border-[#183C2B]/30"
                        }`}
                      />

                      {errors.lastName && (
                        <p className="mt-2 text-xs text-red-700">
                          {errors.lastName}
                        </p>
                      )}
                    </div>

                  </div>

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
                      className={`w-full rounded-2xl border bg-[#F3F0DF]/40 px-5 py-4 text-sm outline-none transition placeholder:text-[#183C2B]/35 focus:bg-[#F3F0DF]/55 disabled:cursor-not-allowed disabled:opacity-60 ${
                        errors.email
                          ? "border-red-700/50"
                          : "border-[#183C2B]/10 focus:border-[#183C2B]/30"
                      }`}
                    />

                    {errors.email && (
                      <p className="mt-2 text-xs text-red-700">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Password */}
                  <div>
                    <label
                      htmlFor="password"
                      className="mb-2 block text-xs uppercase tracking-[0.2em] text-[#183C2B]/50"
                    >
                      Password
                    </label>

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
                      placeholder="At least 8 characters"
                      disabled={isLoading}
                      className={`w-full rounded-2xl border bg-[#F3F0DF]/40 px-5 py-4 text-sm outline-none transition placeholder:text-[#183C2B]/35 focus:bg-[#F3F0DF]/55 disabled:cursor-not-allowed disabled:opacity-60 ${
                        errors.password
                          ? "border-red-700/50"
                          : "border-[#183C2B]/10 focus:border-[#183C2B]/30"
                      }`}
                    />

                    {errors.password && (
                      <p className="mt-2 text-xs text-red-700">
                        {errors.password}
                      </p>
                    )}
                  </div>

                  {/* Confirm Password */}
                  <div>
                    <label
                      htmlFor="confirmPassword"
                      className="mb-2 block text-xs uppercase tracking-[0.2em] text-[#183C2B]/50"
                    >
                      Confirm Password
                    </label>

                    <input
                      id="confirmPassword"
                      type="password"
                      value={form.confirmPassword}
                      onChange={(event) =>
                        handleChange(
                          "confirmPassword",
                          event.target.value
                        )
                      }
                      placeholder="Repeat your password"
                      disabled={isLoading}
                      className={`w-full rounded-2xl border bg-[#F3F0DF]/40 px-5 py-4 text-sm outline-none transition placeholder:text-[#183C2B]/35 focus:bg-[#F3F0DF]/55 disabled:cursor-not-allowed disabled:opacity-60 ${
                        errors.confirmPassword
                          ? "border-red-700/50"
                          : "border-[#183C2B]/10 focus:border-[#183C2B]/30"
                      }`}
                    />

                    {errors.confirmPassword && (
                      <p className="mt-2 text-xs text-red-700">
                        {errors.confirmPassword}
                      </p>
                    )}
                  </div>

                  {/* Terms */}
                  <label className="flex cursor-pointer items-start gap-3 pt-1">
                    <input
                      type="checkbox"
                      disabled={isLoading}
                      className="mt-0.5 h-4 w-4 accent-[#183C2B]"
                    />

                    <span className="text-xs leading-5 text-[#183C2B]/55">
                      I agree to the VERDE terms and conditions.
                    </span>
                  </label>

                  {/* Server Error */}
                  {serverError && (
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
                      {serverError}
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
                        Creating Account...
                      </>
                    ) : (
                      "Create Account →"
                    )}
                  </motion.button>

                </form>

                {/* Login */}
                <div className="mt-8 border-t border-[#183C2B]/10 pt-6 text-center">

                  <p className="text-sm text-[#183C2B]/55">
                    Already have a VERDE account?
                  </p>

                  <Link
                    href="/login"
                    className="mt-2 inline-block text-sm font-medium text-[#183C2B] transition hover:opacity-60"
                  >
                    Sign in →
                  </Link>

                </div>
              </>
            )}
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

export default RegisterPage;
