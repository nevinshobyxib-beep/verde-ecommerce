"use client";

import { motion } from "framer-motion";

type QuantitySelectorProps = {
  quantity: number;
  onQuantityChange: (quantity: number) => void;
};

const QuantitySelector = ({
  quantity,
  onQuantityChange,
}: QuantitySelectorProps) => {
  return (
    <div className="flex items-center rounded-full border border-[#183C2B]/15 bg-[#F3F0DF]/20">
      <motion.button
        whileTap={{ scale: 0.9 }}
        type="button"
        onClick={() =>
          onQuantityChange(Math.max(1, quantity - 1))
        }
        className="flex h-10 w-10 items-center justify-center rounded-full text-lg transition hover:bg-[#F3F0DF]/40"
      >
        −
      </motion.button>

      <span className="w-8 text-center text-sm">
        {quantity}
      </span>

      <motion.button
        whileTap={{ scale: 0.9 }}
        type="button"
        onClick={() =>
          onQuantityChange(quantity + 1)
        }
        className="flex h-10 w-10 items-center justify-center rounded-full text-lg transition hover:bg-[#F3F0DF]/40"
      >
        +
      </motion.button>
    </div>
  );
};

export default QuantitySelector;