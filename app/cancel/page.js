import Link from "next/link";

export const metadata = { title: "Checkout canceled" };

export default function CancelPage() {
  return (
    <section className="py-16 lg:py-24">
      <h1 className="font-display text-[clamp(2.25rem,5vw,3.5rem)] font-extrabold leading-none tracking-[-0.03em]">
        Checkout canceled
      </h1>
      <p className="mt-4 max-w-[48ch] text-lg leading-relaxed text-muted">
        You left Stripe before paying. Your cart is still here.
      </p>
      <Link href="/cart" className="key key-signal mt-8">
        Back to cart
      </Link>
    </section>
  );
}
