import Link from "next/link";
import { formatMoney } from "@/lib/format";
import AddToCart from "./addToCart";
import ProductPhoto from "./productPhoto";

export const productHref = (product) =>
  `/product?price_id=${encodeURIComponent(product.id)}`;

export default function ProductTile({ product, wide = false, eager = false }) {
  return (
    <article
      className={`flex flex-col rounded-2xl bg-tile p-5 sm:p-6 ${
        wide ? "sm:col-span-2 sm:flex-row sm:items-center sm:gap-8" : ""
      }`}
    >
      <Link
        href={productHref(product)}
        className={`block ${wide ? "sm:w-1/2" : ""}`}
        aria-hidden="true"
        tabIndex={-1}
      >
        <ProductPhoto
          product={product}
          eager={eager}
          className={wide ? "h-52 sm:h-64" : "h-44 sm:h-48"}
        />
      </Link>

      <div className={`flex flex-1 flex-col ${wide ? "mt-5 sm:mt-0" : "mt-5"}`}>
        <div className="flex items-baseline justify-between gap-4">
          <h2 className={`font-display font-semibold tracking-tight ${wide ? "text-2xl" : "text-xl"}`}>
            <Link href={productHref(product)} className="hover:underline hover:underline-offset-4">
              {product.name}
            </Link>
          </h2>
          <p className={`font-display font-semibold tabular-nums ${wide ? "text-2xl" : "text-xl"}`}>
            {formatMoney(product.amount, product.currency)}
          </p>
        </div>

        {product.description && (
          <p className="mt-2 max-w-[46ch] text-[0.95rem] leading-relaxed text-muted">
            {product.description}
          </p>
        )}

        <div className="mt-auto pt-5">
          <AddToCart product={product} />
        </div>
      </div>
    </article>
  );
}
