import { getProducts } from "@/lib/stripe";
import { formatMoney } from "@/lib/format";
import ProductTile from "@/components/productTile";
import AddSetup from "@/components/addSetup";

export const revalidate = 300;

const numberWords = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine"];

export default async function Home() {
  const { products, error } = await getProducts();

  if (products.length === 0) {
    return (
      <section className="max-w-xl py-20">
        <h1 className="font-display text-4xl font-bold tracking-tight">
          The catalog didn&apos;t load
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">
          {error === "missing-key"
            ? "Add your Stripe test key as STRIPE_SECRET in .env.local, then restart the server. Products and prices come straight from your Stripe account."
            : "Stripe didn't answer. Refresh the page in a moment."}
        </p>
      </section>
    );
  }

  const total = products.reduce((sum, product) => sum + product.amount, 0);
  const sameCurrency = products.every((p) => p.currency === products[0].currency);
  const count = numberWords[products.length] ?? products.length;
  const featureFirst = products.length % 2 === 1;

  return (
    <div className="grid gap-10 pt-10 lg:grid-cols-12 lg:gap-12 lg:pt-16">
      <section className="lg:col-span-5">
        <div className="lg:sticky lg:top-10">
          <h1 className="font-display text-[clamp(2.75rem,7vw,4.5rem)] font-extrabold leading-[0.95] tracking-[-0.035em]">
            {sameCurrency ? (
              <>
                The whole desk for{" "}
                <span className="tabular-nums">{formatMoney(total, products[0].currency)}</span>.
              </>
            ) : (
              "Gear for the whole desk."
            )}
          </h1>
          <p className="mt-6 max-w-[38ch] text-lg leading-relaxed text-muted">
            {count} {products.length === 1 ? "piece" : "pieces"} of gaming gear.
            Buy one, or put the full setup in your cart with a single press.
          </p>
          <div className="mt-8">
            <AddSetup products={products} />
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:col-span-7" aria-label="Products">
        {products.map((product, index) => (
          <ProductTile
            key={product.id}
            product={product}
            wide={featureFirst && index === 0}
            eager={index < 3}
          />
        ))}
      </section>
    </div>
  );
}
