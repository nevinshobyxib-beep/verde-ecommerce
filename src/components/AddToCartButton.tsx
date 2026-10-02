"use client";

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

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  return (
    <button
      type="button"
      onClick={handleAddToCart}
      className="mt-8 w-full rounded-full bg-[#183C2B] px-8 py-4 text-sm font-medium text-[#F3F0DF] transition duration-300 hover:bg-[#3F6548]"
    >
      Add to Cart →
    </button>
  );
};

export default AddToCartButton;