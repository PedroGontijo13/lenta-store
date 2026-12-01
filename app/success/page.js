import Link from "next/link";
import ClearCart from "@/components/clearCart";

export const metadata = { title: "Payment received" };

export default function SuccessPage() {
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
