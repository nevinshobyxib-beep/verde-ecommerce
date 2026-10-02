"use client";

import { useState } from "react";
import QuantitySelector from "@/components/QuantitySelector";
import AddToCartButton from "@/components/AddToCartButton";
import type { Product } from "@/types/product";

type ProductActionsProps = {
  product: Product;
};

const ProductActions = ({
  product,
}: ProductActionsProps) => {
  const [quantity, setQuantity] = useState(1);

  return (
    <>
      <div className="mt-10 flex items-center justify-between">
        <p className="text-sm uppercase tracking-[0.2em] text-[#183C2B]/50">
          Quantity
        </p>

        <QuantitySelector
          quantity={quantity}
          onQuantityChange={setQuantity}
        />
      </div>

      <AddToCartButton
        product={product}
        quantity={quantity}
      />

      <p className="mt-4 text-center text-xs text-[#183C2B]/40">
        Carefully made for everyday use.
      </p>
    </>
  );
};

export default ProductActions;