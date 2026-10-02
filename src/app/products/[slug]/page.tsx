
import Link from "next/link";

import { notFound } from "next/navigation";

import Navbar from "@/components/Navbar";

import ProductImage from "@/components/ProductImage";

import ProductActions from "@/components/ProductActions";

import { prisma } from "@/lib/prisma";

type ProductPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

const ProductPage = async ({
  params,
}: ProductPageProps) => {
  const { slug } = await params;

  const databaseProduct = await prisma.product.findUnique({
    where: {
      slug,
    },
  });

  if (!databaseProduct) {
    notFound();
  }

  const product = {
    ...databaseProduct,
    price: Number(databaseProduct.price),
  };

  return (
    <main className="min-h-screen bg-[#B7B89A] text-[#183C2B]">
      <Navbar />

      <section className="px-6 pb-24 pt-32 sm:pt-40">
        <div className="mx-auto max-w-7xl">

          <div className="grid gap-14 md:grid-cols-[1.05fr_0.95fr] md:items-center md:gap-20">

            {/* Product Image */}
            <ProductImage
              src={product.image}
              alt={product.name}
            />

            {/* Product Information */}
            <div className="max-w-xl">

              {/* Category */}
              <p className="text-sm uppercase tracking-[0.3em] text-[#183C2B]/50">
                {product.category}
              </p>

              {/* Product Name */}
              <h1 className="mt-5 text-5xl font-medium leading-[0.95] tracking-[-0.05em] sm:text-6xl md:text-7xl">
                {product.name}
              </h1>

              {/* Price */}
              <p className="mt-7 text-xl text-[#183C2B]/70">
                ${product.price}
              </p>

              <div className="mt-8 h-px bg-[#183C2B]/10" />

              {/* Description */}
              <p className="mt-8 max-w-lg text-base leading-8 text-[#183C2B]/70">
                {product.description}
              </p>

              {/* Product Details */}
              <div className="mt-10 grid grid-cols-2 gap-6 border-y border-[#183C2B]/10 py-6">

                {/* Collection */}
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#183C2B]/40">
                    Collection
                  </p>

                  <p className="mt-2 text-sm">
                    {product.category}
                  </p>
                </div>

                {/* Availability */}
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#183C2B]/40">
                    Availability
                  </p>

                  <p className="mt-2 text-sm">
                    {product.stock > 0
                      ? "In stock"
                      : "Out of stock"}
                  </p>
                </div>

              </div>

              {/* Product Actions */}
              <ProductActions product={product} />

            </div>
          </div>

          {/* Back */}
          <div className="mt-20 border-t border-[#183C2B]/10 pt-8">

            <Link
              href="/products"
              className="group inline-flex items-center gap-3 text-sm text-[#183C2B]/60 transition duration-300 hover:text-[#183C2B]"
            >
              <span className="transition-transform duration-300 group-hover:-translate-x-1">
                ←
              </span>

              Back to all products
            </Link>

          </div>

        </div>
      </section>
    </main>
  );
};

export default ProductPage;