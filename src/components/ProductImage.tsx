"use client";

import { motion } from "framer-motion";

type ProductImageProps = {
  src: string;
  alt: string;
};

const ProductImage = ({ src, alt }: ProductImageProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.88 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        duration: 1.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group overflow-hidden rounded-[2rem] bg-[#D4D3B8]"
    >
      <motion.img
        src={src}
        alt={alt}
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{
          duration: 1.4,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="aspect-[4/5] h-full w-full object-cover transition duration-700 group-hover:scale-105"
      />
    </motion.div>
  );
};

export default ProductImage;