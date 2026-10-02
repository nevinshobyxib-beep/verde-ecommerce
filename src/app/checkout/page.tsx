
"use client";

import { useState } from "react";

import Link from "next/link";

import { motion } from "framer-motion";

import Navbar from "@/components/Navbar";

import { useCart } from "@/context/CartContext";

type CheckoutForm = {
  firstName: string;
  lastName: string;
  email: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
};

type FormErrors = Partial<
  Record<keyof CheckoutForm, string>
>;

type PlacedOrderItem = {
  id: number;
  productId: number;
  productName: string;
  unitPrice: number;
  quantity: number;
};

type PlacedOrder = {
  id: number;
  status: string;
  subtotal: number;
  total: number;
  createdAt: string;
  items: PlacedOrderItem[];
};

const CheckoutPage = () => {
  const {
    items,
    clearCart,
  } = useCart();

  const [form, setForm] = useState<CheckoutForm>({
    firstName: "",
    lastName: "",
    email: "",
    address: "",
    city: "",
    postalCode: "",
    country: "",
  });

  const [errors, setErrors] =
    useState<FormErrors>({});

  const [isOrderPlaced, setIsOrderPlaced] =
    useState(false);

  const [placedOrder, setPlacedOrder] =
    useState<PlacedOrder | null>(null);

  const [serverError, setServerError] =
    useState("");

  const [isLoading, setIsLoading] =
    useState(false);

  const subtotal = items.reduce(
    (sum, item) =>
      sum +
      item.product.price *
        item.quantity,
    0
  );

  const shipping =
    subtotal > 100 ? 0 : 10;

  const total =
    subtotal + shipping;

  const handleChange = (
    field: keyof CheckoutForm,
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

    if (!form.address.trim()) {
      newErrors.address =
        "Address is required.";
    }

    if (!form.city.trim()) {
      newErrors.city =
        "City is required.";
    }

    if (!form.postalCode.trim()) {
      newErrors.postalCode =
        "Postal code is required.";
    }

    if (!form.country.trim()) {
      newErrors.country =
        "Country is required.";
    }

    setErrors(newErrors);

    return (
      Object.keys(newErrors).length === 0
    );
  };

const handlePlaceOrder = async () => {
  const isValid = validateForm();

  if (!isValid) {
    return;
  }

  setServerError("");
  setIsLoading(true);

  try {
    const response = await fetch(
      "/api/orders",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          firstName: form.firstName,
          lastName: form.lastName,
          email: form.email,
          address: form.address,
          city: form.city,
          postalCode: form.postalCode,
          country: form.country,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      setServerError(
        data.message ||
          "Unable to place your order."
      );

      return;
    }

    setPlacedOrder(data.order);

    await clearCart();

    setIsOrderPlaced(true);
  } catch (error) {
    console.error(
      "Place order error:",
      error
    );

    setServerError(
      "Unable to place your order. Please try again."
    );
  } finally {
    setIsLoading(false);
  }
};
  /*
   * Keep the success state above the empty-cart
   * check so clearing the cart does not hide
   * the order confirmation.
   */
  if (isOrderPlaced && placedOrder) {
    return (
      <main className="min-h-screen bg-[#B7B89A] text-[#183C2B]">
        <Navbar />

        <section className="flex min-h-screen items-center justify-center px-6 pt-20">
          <motion.div
            initial={{
              opacity: 0,
              y: 40,
              scale: 0.96,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="w-full max-w-2xl text-center"
          >
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#183C2B] text-2xl text-[#F3F0DF]">
              ✓
            </div>

            <p className="mt-8 text-xs uppercase tracking-[0.3em] text-[#183C2B]/50">
              Order Confirmed
            </p>

            <h1 className="mt-5 text-5xl font-medium leading-[0.95] tracking-[-0.05em] sm:text-6xl">
              Thank you for your order.
            </h1>

            <p className="mx-auto mt-6 max-w-md leading-7 text-[#183C2B]/60">
              Your VERDE order has been received.
              We'll keep you updated as it moves forward.
            </p>

            {/* Order Number */}
            <div className="mx-auto mt-8 inline-flex rounded-full border border-[#183C2B]/10 bg-[#F3F0DF]/30 px-5 py-3 text-sm">
              Order #{placedOrder.id}
            </div>

            {/* Order Items */}
            <div className="mt-10 rounded-[2rem] bg-[#F3F0DF]/35 p-6 text-left sm:p-8">

              <div className="flex items-center justify-between border-b border-[#183C2B]/10 pb-5">
                <div>
                  <p className="text-xs uppercase tracking-[0.25em] text-[#183C2B]/45">
                    Your Order
                  </p>

                  <h2 className="mt-2 text-2xl font-medium">
                    Order details
                  </h2>
                </div>

                <p className="text-sm text-[#183C2B]/50">
                  {placedOrder.status}
                </p>
              </div>

              <div className="mt-6 space-y-5">
                {placedOrder.items.map(
                  (item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-4"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium">
                          {item.productName}
                        </p>

                        <p className="mt-1 text-xs text-[#183C2B]/50">
                          {item.quantity} × $
                          {item.unitPrice}
                        </p>
                      </div>

                      <p className="text-sm font-medium">
                        $
                        {(
                          item.unitPrice *
                          item.quantity
                        ).toFixed(2)}
                      </p>
                    </div>
                  )
                )}
              </div>

              <div className="my-6 h-px bg-[#183C2B]/10" />

              <div className="flex justify-between text-sm">
                <span className="text-[#183C2B]/55">
                  Subtotal
                </span>

                <span>
                  $
                  {placedOrder.subtotal.toFixed(
                    2
                  )}
                </span>
              </div>

              <div className="mt-3 flex justify-between text-sm">
                <span className="text-[#183C2B]/55">
                  Total
                </span>

                <span className="font-medium">
                  $
                  {placedOrder.total.toFixed(
                    2
                  )}
                </span>
              </div>
            </div>

            <Link
              href="/products"
              className="mt-9 inline-flex rounded-full bg-[#183C2B] px-7 py-3.5 text-sm font-medium text-[#F3F0DF] transition hover:bg-[#3F6548]"
            >
              Continue Shopping →
            </Link>
          </motion.div>
        </section>
      </main>
    );
  }

  /*
   * Empty cart check comes after the success
   * state so the success screen can still render
   * after the cart is cleared.
   */
  if (items.length === 0) {
    return (
      <main className="min-h-screen bg-[#B7B89A] text-[#183C2B]">
        <Navbar />

        <section className="flex min-h-screen items-center justify-center px-6 pt-20">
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
            className="max-w-md text-center"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-[#183C2B]/50">
              Checkout
            </p>

            <h1 className="mt-5 text-4xl font-medium tracking-[-0.05em]">
              Your cart is empty.
            </h1>

            <p className="mt-5 text-[#183C2B]/60">
              Add something from the VERDE collection before
              continuing to checkout.
            </p>

            <Link
              href="/products"
              className="mt-8 inline-flex rounded-full bg-[#183C2B] px-7 py-3.5 text-sm font-medium text-[#F3F0DF] transition hover:bg-[#3F6548]"
            >
              Explore Products →
            </Link>
          </motion.div>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#B7B89A] text-[#183C2B]">
      <Navbar />

      <section className="px-4 pb-24 pt-32 sm:px-6 sm:pt-36">
        <div className="mx-auto max-w-7xl">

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
          >
            <p className="text-xs uppercase tracking-[0.3em] text-[#183C2B]/50 sm:text-sm">
              Checkout
            </p>

            <h1 className="mt-4 text-5xl font-medium tracking-[-0.05em] sm:text-6xl">
              Complete your order.
            </h1>
          </motion.div>

          <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_380px]">

            {/* Checkout Form */}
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
                delay: 0.15,
              }}
              className="rounded-[2rem] bg-[#F3F0DF]/30 p-6 sm:p-8"
            >

              {/* Contact Information */}
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-[#183C2B]/50">
                  Contact Information
                </p>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">

                  {/* First Name */}
                  <div>
                    <input
                      type="text"
                      value={form.firstName}
                      onChange={(event) =>
                        handleChange(
                          "firstName",
                          event.target.value
                        )
                      }
                      placeholder="First name"
                      disabled={isLoading}
                      className={`w-full rounded-2xl border bg-[#F3F0DF]/30 px-5 py-4 text-sm outline-none transition placeholder:text-[#183C2B]/40 disabled:opacity-60 ${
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
                    <input
                      type="text"
                      value={form.lastName}
                      onChange={(event) =>
                        handleChange(
                          "lastName",
                          event.target.value
                        )
                      }
                      placeholder="Last name"
                      disabled={isLoading}
                      className={`w-full rounded-2xl border bg-[#F3F0DF]/30 px-5 py-4 text-sm outline-none transition placeholder:text-[#183C2B]/40 disabled:opacity-60 ${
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
                <div className="mt-4">
                  <input
                    type="email"
                    value={form.email}
                    onChange={(event) =>
                      handleChange(
                        "email",
                        event.target.value
                      )
                    }
                    placeholder="Email address"
                    disabled={isLoading}
                    className={`w-full rounded-2xl border bg-[#F3F0DF]/30 px-5 py-4 text-sm outline-none transition placeholder:text-[#183C2B]/40 disabled:opacity-60 ${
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
              </div>

              {/* Shipping Address */}
              <div className="mt-12">
                <p className="text-xs uppercase tracking-[0.25em] text-[#183C2B]/50">
                  Shipping Address
                </p>

                <div className="mt-6 space-y-4">

                  {/* Address */}
                  <div>
                    <input
                      type="text"
                      value={form.address}
                      onChange={(event) =>
                        handleChange(
                          "address",
                          event.target.value
                        )
                      }
                      placeholder="Address"
                      disabled={isLoading}
                      className={`w-full rounded-2xl border bg-[#F3F0DF]/30 px-5 py-4 text-sm outline-none transition placeholder:text-[#183C2B]/40 disabled:opacity-60 ${
                        errors.address
                          ? "border-red-700/50"
                          : "border-[#183C2B]/10 focus:border-[#183C2B]/30"
                      }`}
                    />

                    {errors.address && (
                      <p className="mt-2 text-xs text-red-700">
                        {errors.address}
                      </p>
                    )}
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">

                    {/* City */}
                    <div>
                      <input
                        type="text"
                        value={form.city}
                        onChange={(event) =>
                          handleChange(
                            "city",
                            event.target.value
                          )
                        }
                        placeholder="City"
                        disabled={isLoading}
                        className={`w-full rounded-2xl border bg-[#F3F0DF]/30 px-5 py-4 text-sm outline-none transition placeholder:text-[#183C2B]/40 disabled:opacity-60 ${
                          errors.city
                            ? "border-red-700/50"
                            : "border-[#183C2B]/10 focus:border-[#183C2B]/30"
                        }`}
                      />

                      {errors.city && (
                        <p className="mt-2 text-xs text-red-700">
                          {errors.city}
                        </p>
                      )}
                    </div>

                    {/* Postal Code */}
                    <div>
                      <input
                        type="text"
                        value={form.postalCode}
                        onChange={(event) =>
                          handleChange(
                            "postalCode",
                            event.target.value
                          )
                        }
                        placeholder="Postal code"
                        disabled={isLoading}
                        className={`w-full rounded-2xl border bg-[#F3F0DF]/30 px-5 py-4 text-sm outline-none transition placeholder:text-[#183C2B]/40 disabled:opacity-60 ${
                          errors.postalCode
                            ? "border-red-700/50"
                            : "border-[#183C2B]/10 focus:border-[#183C2B]/30"
                        }`}
                      />

                      {errors.postalCode && (
                        <p className="mt-2 text-xs text-red-700">
                          {errors.postalCode}
                        </p>
                      )}
                    </div>

                  </div>

                  {/* Country */}
                  <div>
                    <input
                      type="text"
                      value={form.country}
                      onChange={(event) =>
                        handleChange(
                          "country",
                          event.target.value
                        )
                      }
                      placeholder="Country"
                      disabled={isLoading}
                      className={`w-full rounded-2xl border bg-[#F3F0DF]/30 px-5 py-4 text-sm outline-none transition placeholder:text-[#183C2B]/40 disabled:opacity-60 ${
                        errors.country
                          ? "border-red-700/50"
                          : "border-[#183C2B]/10 focus:border-[#183C2B]/30"
                      }`}
                    />

                    {errors.country && (
                      <p className="mt-2 text-xs text-red-700">
                        {errors.country}
                      </p>
                    )}
                  </div>

                </div>
              </div>

              {/* Payment */}
              <div className="mt-12">
                <p className="text-xs uppercase tracking-[0.25em] text-[#183C2B]/50">
                  Payment
                </p>

                <div className="mt-6 rounded-2xl border border-[#183C2B]/10 bg-[#F3F0DF]/30 p-5">
                  <p className="text-sm font-medium">
                    Secure payment
                  </p>

                  <p className="mt-2 text-sm leading-6 text-[#183C2B]/60">
                    Payment processing will be connected
                    later when the VERDE backend and
                    payment system are implemented.
                  </p>
                </div>
              </div>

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
                  className="mt-6 text-sm text-red-700"
                >
                  {serverError}
                </motion.p>
              )}

              {/* Place Order */}
              <motion.button
                whileTap={{
                  scale: isLoading ? 1 : 0.98,
                }}
                type="button"
                onClick={handlePlaceOrder}
                disabled={isLoading}
                className="mt-10 flex w-full items-center justify-center rounded-full bg-[#183C2B] px-8 py-4 text-sm font-medium text-[#F3F0DF] transition hover:bg-[#3F6548] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isLoading ? (
                  <>
                    <span className="mr-3 h-4 w-4 animate-spin rounded-full border-2 border-[#F3F0DF]/30 border-t-[#F3F0DF]" />
                    Placing Order...
                  </>
                ) : (
                  "Place Order →"
                )}
              </motion.button>

            </motion.div>

            {/* Order Summary */}
            <motion.aside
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
                delay: 0.25,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="h-fit rounded-[2rem] bg-[#183C2B] p-6 text-[#F3F0DF] sm:p-7 lg:sticky lg:top-28"
            >
              <p className="text-xs uppercase tracking-[0.25em] text-[#F3F0DF]/50">
                Your Order
              </p>

              <div className="mt-7 space-y-5">
                {items.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex gap-4"
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="h-20 w-16 rounded-xl object-cover"
                    />

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm">
                        {item.product.name}
                      </p>

                      <p className="mt-1 text-xs text-[#F3F0DF]/50">
                        Quantity: {item.quantity}
                      </p>
                    </div>

                    <p className="text-sm">
                      $
                      {(
                        item.product.price *
                        item.quantity
                      ).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="my-7 h-px bg-[#F3F0DF]/10" />

              <div className="space-y-4 text-sm">

                <div className="flex justify-between">
                  <span className="text-[#F3F0DF]/60">
                    Subtotal
                  </span>

                  <span>
                    ${subtotal.toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-[#F3F0DF]/60">
                    Shipping
                  </span>

                  <span>
                    {shipping === 0
                      ? "Free"
                      : `$${shipping.toFixed(2)}`}
                  </span>
                </div>

              </div>

              <div className="my-6 h-px bg-[#F3F0DF]/10" />

              <div className="flex items-center justify-between">
                <span>Total</span>

                <span className="text-xl">
                  ${total.toFixed(2)}
                </span>
              </div>

              <Link
                href="/cart"
                className="mt-7 block text-center text-xs text-[#F3F0DF]/50 transition hover:text-[#F3F0DF]"
              >
                ← Return to cart
              </Link>

            </motion.aside>

          </div>
        </div>
      </section>
    </main>
  );
};

export default CheckoutPage;
