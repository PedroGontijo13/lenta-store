"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import useCart, { cartCount, cartTotal } from "../(store)/store";
import { formatMoney } from "@/lib/format";
import ProductPhoto from "@/components/productPhoto";
import QuantityStepper from "@/components/quantityStepper";
import { productHref } from "@/components/productTile";

export default function CartPage() {
  const cart = useCart((state) => state.cart);
  const hydrated = useCart((state) => state.hydrated);
  const removeItem = useCart((state) => state.removeItem);
  const [status, setStatus] = useState("idle");

  // Coming back from Stripe with the Back button restores this page from the
  // back/forward cache, still marked as loading.
  useEffect(() => {
    const reset = (event) => {
      if (event.persisted) setStatus("idle");
    };
    window.addEventListener("pageshow", reset);
    return () => window.removeEventListener("pageshow", reset);
  }, []);

  async function checkout() {
    setStatus("loading");
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lineItems: cart.map((item) => ({ price: item.id, quantity: item.quantity })),
        }),
      });
      const data = await res.json();

      if (res.status === 409 && Array.isArray(data.unavailable)) {
        data.unavailable.forEach((id) => removeItem(id));
        setStatus("unavailable");
        return;
      }
      if (!res.ok || !data.url) throw new Error(data.error ?? "No checkout URL");
      window.location.assign(data.url);
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  }

  if (!hydrated) {
    return <div className="min-h-[50vh]" aria-busy="true" />;
  }

  if (cart.length === 0) {
    return (
      <section className="py-16 lg:py-24">
        <h1 className="font-display text-[clamp(2.25rem,5vw,3.5rem)] font-extrabold leading-none tracking-[-0.03em]">
          Your cart is empty
        </h1>
        <p className="mt-4 max-w-[48ch] text-lg text-muted" role={status === "unavailable" ? "alert" : undefined}>
          {status === "unavailable"
            ? "The items in your cart are no longer sold, so we removed them."
            : "Pick a headset, a keyboard or a mouse to get started."}
        </p>
        <Link href="/" className="key mt-8">
          See the gear
        </Link>
      </section>
    );
  }

  const currency = cart[0].currency;
  const count = cartCount(cart);

  return (
    <div className="pt-8 lg:pt-12">
      <h1 className="font-display text-[clamp(2.25rem,5vw,3.5rem)] font-extrabold leading-none tracking-[-0.03em]">
        Your cart
      </h1>

      <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-12">
        <ul className="space-y-3 lg:col-span-7">
          {cart.map((item) => (
            <li key={item.id} className="flex gap-4 rounded-2xl bg-tile p-4 sm:gap-6 sm:p-5">
              <ProductPhoto product={item} className="h-20 w-20 shrink-0 sm:h-24 sm:w-28" />
              <div className="flex min-w-0 flex-1 flex-col gap-3">
                <div className="flex items-baseline justify-between gap-4">
                  <Link
                    href={productHref(item)}
                    className="font-display text-lg font-semibold hover:underline hover:underline-offset-4"
                  >
                    {item.name}
                  </Link>
                  <p className="font-display text-lg font-semibold tabular-nums">
                    {formatMoney(item.amount * item.quantity, item.currency)}
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 pb-1">
                  <QuantityStepper id={item.id} name={item.name} quantity={item.quantity} />
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    className="text-sm font-medium text-muted underline decoration-line underline-offset-4 hover:text-ink hover:decoration-ink"
                    aria-label={`Remove ${item.name} from cart`}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="lg:col-span-5">
          <div className="rounded-2xl bg-white p-6 lg:sticky lg:top-10">
            <div className="flex items-baseline justify-between">
              <p className="text-muted">
                Total for {count} {count === 1 ? "item" : "items"}
              </p>
              <p className="font-display text-3xl font-bold tabular-nums">
                {formatMoney(cartTotal(cart), currency)}
              </p>
            </div>

            <button
              type="button"
              onClick={checkout}
              disabled={status === "loading"}
              aria-busy={status === "loading"}
              className="key key-signal mt-6 w-full"
            >
              {status === "loading" ? "Opening Stripe…" : "Go to checkout"}
            </button>

            {status === "unavailable" && (
              <p className="mt-4 text-sm font-medium text-red-700" role="alert">
                We removed items that are no longer sold. Check your cart, then go to checkout again.
              </p>
            )}

            {status === "error" && (
              <p className="mt-4 text-sm font-medium text-red-700" role="alert">
                Checkout didn&apos;t open. Check your connection and press the button again.
              </p>
            )}

            <p className="mt-6 border-t border-line pt-5 text-sm leading-relaxed text-muted">
              This is a demo, so Stripe runs in test mode. Pay with card{" "}
              <span className="whitespace-nowrap font-semibold tabular-nums text-ink">
                4242 4242 4242 4242
              </span>
              , any future date and any CVC. Nothing is charged.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
