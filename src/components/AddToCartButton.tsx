"use client";

import { useState } from "react";

import { useCart } from "@/context/CartContext";
import type { Product } from "@/types/product";

type AddToCartButtonProps = {
  product: Product;
  quantity: number;
};

const AddToCartButton = ({
  product,
  quantity,
}: AddToCartButtonProps) => {
  const { addToCart } = useCart();

  const [message, setMessage] = useState("");

  const handleAddToCart = async () => {
    setMessage("");

    try {
      await addToCart(product, quantity);
      setMessage("Added to your cart.");
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleAddToCart}
        className="mt-8 w-full rounded-full bg-[#183C2B] px-8 py-4 text-sm font-medium text-[#F3F0DF] transition duration-300 hover:bg-[#3F6548]"
      >
        Add to Cart →
      </button>

      <p role="status" className="mt-4 text-center text-sm">
        {message}
      </p>
    </>
  );
};

export default AddToCartButton;