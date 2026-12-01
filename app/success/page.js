import Link from "next/link";
import ClearCart from "@/components/clearCart";
import { getStripe } from "@/lib/stripe";

export const metadata = { title: "Order status" };

async function isPaid(sessionId) {
  if (typeof sessionId !== "string" || !sessionId.startsWith("cs_")) return false;
  try {
    const session = await getStripe()?.checkout.sessions.retrieve(sessionId);
    return session?.payment_status === "paid";
  } catch {
    return false;
  }
}

export default async function SuccessPage({ searchParams }) {
  const { session_id } = await searchParams;
  const paid = await isPaid(session_id);

  if (!paid) {
    return (
      <section className="py-16 lg:py-24">
        <h1 className="font-display text-[clamp(2.25rem,5vw,3.5rem)] font-extrabold leading-none tracking-[-0.03em]">
          No payment found
        </h1>
        <p className="mt-4 max-w-[48ch] text-lg leading-relaxed text-muted">
          This page confirms an order right after checkout. Nothing was paid
          in this visit, and your cart is unchanged.
        </p>
        <Link href="/cart" className="key mt-8">
          Back to cart
        </Link>
      </section>
    );
  }

  return (
    <section className="py-16 lg:py-24">
      <ClearCart />
      <h1 className="font-display text-[clamp(2.25rem,5vw,3.5rem)] font-extrabold leading-none tracking-[-0.03em]">
        Payment received
      </h1>
      <p className="mt-4 max-w-[48ch] text-lg leading-relaxed text-muted">
        Stripe confirmed your order. It ran in test mode, so nothing was
        charged and nothing ships.
      </p>
      <Link href="/" className="key mt-8">
        Back to the store
      </Link>
    </section>
  );
}
