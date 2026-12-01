import Stripe from "stripe";
import { unstable_cache } from "next/cache";

export function getStripe() {
  const secret = process.env.STRIPE_SECRET;
  if (!secret) return null;
  return new Stripe(secret, { apiVersion: "2022-11-15" });
}

async function fetchProducts() {
  const stripe = getStripe();
  if (!stripe) throw new Error("missing-key");

  const prices = await stripe.prices
    .list({ active: true, limit: 100, expand: ["data.product"] })
    .autoPagingToArray({ limit: 1000 });

  const sellable = prices.filter(
    (price) =>
      price.type === "one_time" &&
      price.unit_amount != null &&
      price.product?.active
  );

  // One tile per product: its default price when it has several active ones.
  const byProduct = new Map();
  for (const price of sellable) {
    const current = byProduct.get(price.product.id);
    if (!current || price.product.default_price === price.id) {
      byProduct.set(price.product.id, price);
    }
  }

  // A Checkout Session takes a single currency, so the store sells in one.
  const unique = [...byProduct.values()];
  const currency = unique[0]?.currency;

  return unique
    .filter((price) => price.currency === currency)
    .map((price) => ({
      id: price.id,
      name: price.product.name,
      description: price.product.description ?? "",
      image: price.product.images?.[0] ?? null,
      amount: price.unit_amount,
      currency: price.currency,
    }));
}

// The catalog changes rarely, so one Stripe call serves every page for 5 minutes.
// Failures throw inside the cached function, so only good results are stored.
const getCachedProducts = unstable_cache(fetchProducts, ["stripe-catalog-v2"], {
  revalidate: 300,
});

export async function getProducts() {
  try {
    return { products: await getCachedProducts(), error: null };
  } catch (error) {
    if (error?.message === "missing-key") {
      return { products: [], error: "missing-key" };
    }
    console.error("Stripe catalog request failed:", error);
    return { products: [], error: "request-failed" };
  }
}
