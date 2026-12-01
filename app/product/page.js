import Link from "next/link";
import { notFound } from "next/navigation";
import { getProducts } from "@/lib/stripe";
import { formatMoney } from "@/lib/format";
import AddToCart from "@/components/addToCart";
import ProductPhoto from "@/components/productPhoto";
import { productHref } from "@/components/productTile";

async function findProduct(searchParams) {
  const { price_id } = await searchParams;
  const { products } = await getProducts();
  const product = products.find((item) => item.id === price_id);
  return { product, others: products.filter((item) => item.id !== price_id) };
}

export async function generateMetadata({ searchParams }) {
  const { product } = await findProduct(searchParams);
  if (!product) return {};
  return {
    title: product.name,
    description: product.description || `${product.name} at Lenta Store.`,
  };
}

export default async function ProductPage({ searchParams }) {
  const { product, others } = await findProduct(searchParams);
  if (!product) notFound();

  return (
    <div className="pt-8 lg:pt-12">
      <Link href="/" className="text-sm font-medium text-muted underline decoration-line underline-offset-4 hover:text-ink hover:decoration-ink">
        All gear
      </Link>

      <div className="mt-6 grid gap-8 md:grid-cols-2 md:gap-12">
        <ProductPhoto
          product={product}
          eager
          className="aspect-square rounded-2xl bg-tile p-8 sm:p-12"
        />

        <div className="flex flex-col justify-center">
          <h1 className="font-display text-[clamp(2.25rem,5vw,3.5rem)] font-extrabold leading-none tracking-[-0.03em]">
            {product.name}
          </h1>
          <p className="mt-4 font-display text-3xl font-semibold tabular-nums">
            {formatMoney(product.amount, product.currency)}
          </p>
          {product.description && (
            <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-muted">
              {product.description}
            </p>
          )}
          <div className="mt-8">
            <AddToCart product={product} showCartLink />
          </div>
        </div>
      </div>

      {others.length > 0 && (
        <section className="mt-16">
          <h2 className="font-display text-2xl font-bold tracking-tight">
            Also on the desk
          </h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2">
            {others.map((other) => (
              <li key={other.id}>
                <Link
                  href={productHref(other)}
                  className="group flex items-center gap-5 rounded-2xl bg-tile p-4"
                >
                  <ProductPhoto product={other} className="h-20 w-24 shrink-0" />
                  <span className="flex-1 font-display text-lg font-semibold group-hover:underline group-hover:underline-offset-4">
                    {other.name}
                  </span>
                  <span className="font-display text-lg font-semibold tabular-nums">
                    {formatMoney(other.amount, other.currency)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
