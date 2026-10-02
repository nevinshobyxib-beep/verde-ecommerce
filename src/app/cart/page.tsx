
"use client";

import Link from "next/link";

import { AnimatePresence, motion } from "framer-motion";

import Navbar from "@/components/Navbar";

import { useCart } from "@/context/CartContext";

const CartPage = () => {
  const {
    items,
    removeFromCart,
    updateQuantity,
  } = useCart();

  const total = items.reduce(
    (sum, item) =>
      sum + item.product.price * item.quantity,
    0
  );

  return (
    <main className="min-h-screen bg-[#B7B89A] text-[#183C2B]">
      <Navbar />

      <section className="px-4 pb-20 pt-32 sm:px-6 sm:pb-24 sm:pt-36">
        <div className="mx-auto max-w-6xl">

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <p className="text-xs uppercase tracking-[0.3em] text-[#183C2B]/50 sm:text-sm">
              Your Cart
            </p>

            <h1 className="mt-4 max-w-3xl text-4xl font-medium leading-[0.95] tracking-[-0.05em] sm:mt-5 sm:text-6xl">
              Your everyday objects.
            </h1>
          </motion.div>

          {items.length === 0 ? (
            /* Empty Cart */
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.2,
              }}
              className="mt-12 rounded-[1.75rem] border border-[#183C2B]/10 bg-[#F3F0DF]/20 px-5 py-14 text-center sm:mt-16 sm:rounded-[2rem] sm:px-6 sm:py-16"
            >
              <p className="text-base text-[#183C2B]/60 sm:text-lg">
                Your cart is empty.
              </p>

              <Link
                href="/products"
                className="mt-6 inline-flex rounded-full bg-[#183C2B] px-6 py-3.5 text-sm font-medium text-[#F3F0DF] transition hover:bg-[#3F6548]"
              >
                Explore Products →
              </Link>
            </motion.div>
          ) : (
            <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-[1fr_360px] lg:gap-12">

              {/* Cart Items */}
              <div className="space-y-4 sm:space-y-6">
                <AnimatePresence mode="popLayout">
                  {items.map((item) => (
                    <motion.div
                      key={item.product.id}
                      layout
                      initial={{
                        opacity: 0,
                        y: 30,
                        scale: 0.98,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        scale: 1,
                      }}
                      exit={{
                        opacity: 0,
                        x: -40,
                        scale: 0.96,
                      }}
                      transition={{
                        duration: 0.5,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="rounded-[1.75rem] bg-[#F3F0DF]/30 p-4 sm:rounded-[2rem] sm:p-5"
                    >
                      <div className="flex gap-4 sm:gap-5">

                        {/* Product Image */}
                        <motion.img
                          src={item.product.image}
                          alt={item.product.name}
                          whileHover={{ scale: 1.04 }}
                          transition={{ duration: 0.4 }}
                          className="h-28 w-24 shrink-0 rounded-2xl object-cover sm:h-32 sm:w-28"
                        />

                        {/* Product Information */}
                        <div className="min-w-0 flex-1">

                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">

                              <p className="text-[10px] uppercase tracking-[0.2em] text-[#183C2B]/50 sm:text-xs">
                                {item.product.category}
                              </p>

                              <h2 className="mt-1.5 truncate text-base font-medium sm:mt-2 sm:text-lg">
                                {item.product.name}
                              </h2>

                              <p className="mt-1.5 text-sm text-[#183C2B]/60 sm:mt-2">
                                ${item.product.price}
                              </p>

                            </div>

                            {/* Item Total */}
                            <motion.p
                              key={`${item.product.id}-${item.quantity}`}
                              initial={{
                                opacity: 0,
                                y: 6,
                              }}
                              animate={{
                                opacity: 1,
                                y: 0,
                              }}
                              className="shrink-0 text-sm font-medium"
                            >
                              $
                              {item.product.price *
                                item.quantity}
                            </motion.p>
                          </div>

                          {/* Controls */}
                          <div className="mt-5 flex items-center justify-between gap-3">

                            {/* Quantity */}
                            <div className="flex items-center rounded-full border border-[#183C2B]/15 bg-[#F3F0DF]/20">

                              <motion.button
                                whileTap={{ scale: 0.9 }}
                                type="button"
                                onClick={() =>
                                  updateQuantity(
                                    item.product.id,
                                    item.quantity - 1
                                  )
                                }
                                className="flex h-9 w-9 items-center justify-center rounded-full transition hover:bg-[#F3F0DF]/40"
                              >
                                −
                              </motion.button>

                              <span className="w-8 text-center text-sm">
                                {item.quantity}
                              </span>

                              <motion.button
                                whileTap={{ scale: 0.9 }}
                                type="button"
                                onClick={() =>
                                  updateQuantity(
                                    item.product.id,
                                    item.quantity + 1
                                  )
                                }
                                className="flex h-9 w-9 items-center justify-center rounded-full transition hover:bg-[#F3F0DF]/40"
                              >
                                +
                              </motion.button>

                            </div>

                            {/* Remove */}
                            <motion.button
                              whileTap={{ scale: 0.95 }}
                              type="button"
                              onClick={() =>
                                removeFromCart(
                                  item.product.id
                                )
                              }
                              className="text-xs text-[#183C2B]/50 transition hover:text-[#183C2B] sm:text-sm"
                            >
                              Remove
                            </motion.button>

                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Summary */}
              <motion.div
                initial={{
                  opacity: 0,
                  x: 30,
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                }}
                transition={{
                  duration: 0.8,
                  delay: 0.2,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="h-fit rounded-[1.75rem] bg-[#183C2B] p-6 text-[#F3F0DF] sm:rounded-[2rem] sm:p-7"
              >

                <p className="text-xs uppercase tracking-[0.25em] text-[#F3F0DF]/50">
                  Summary
                </p>

                <div className="mt-7 flex items-center justify-between">
                  <span className="text-sm text-[#F3F0DF]/60">
                    Subtotal
                  </span>

                  <span>${total}</span>
                </div>

                <div className="my-5 h-px bg-[#F3F0DF]/10" />

                <div className="flex items-center justify-between">
                  <span className="text-sm">
                    Total
                  </span>

                  <motion.span
                    key={total}
                    initial={{
                      opacity: 0,
                      y: 8,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    className="text-xl"
                  >
                    ${total}
                  </motion.span>
                </div>

                {/* Checkout */}
                <motion.div
                  whileTap={{ scale: 0.98 }}
                  className="mt-7"
                >
                  <Link
                    href="/checkout"
                    className="block w-full rounded-full bg-[#F3F0DF] px-6 py-4 text-center text-sm font-medium text-[#183C2B] transition hover:bg-[#D4D3B8]"
                  >
                    Continue to Checkout →
                  </Link>
                </motion.div>

              </motion.div>

            </div>
          )}
        </div>
      </section>
    </main>
  );
};

export default CartPage;
