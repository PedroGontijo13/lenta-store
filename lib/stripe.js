import Stripe from "stripe";
import { unstable_cache } from "next/cache";

export function getStripe() {
  const secret = process.env.STRIPE_SECRET;
  if (!secret) return null;
  return new Stripe(secret, { apiVersion: "2022-11-15" });
}

async function fetchProducts() {
  const stripe = getStripe();
  if (!stripe) return { products: [], error: "missing-key" };

  try {
    const res = await stripe.prices.list({
      active: true,
      limit: 100,
      expand: ["data.product"],
    });

    const products = res.data
      .filter(
        (price) =>
          price.type === "one_time" &&
          price.unit_amount != null &&
          price.product?.active
      )
      .map((price) => ({
        id: price.id,
        name: price.product.name,
        description: price.product.description ?? "",
        image: price.product.images?.[0] ?? null,
        amount: price.unit_amount,
        currency: price.currency,
      }));

    return { products, error: null };
  } catch (error) {
    console.error("Stripe catalog request failed:", error);
    return { products: [], error: "request-failed" };
  }
}

// The catalog changes rarely, so one Stripe call serves every page for 5 minutes.
export const getProducts = unstable_cache(fetchProducts, ["stripe-catalog"], {
  revalidate: 300,
});
