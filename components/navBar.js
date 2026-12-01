"use client";
import Link from "next/link";
import useCart, { cartCount } from "@/app/(store)/store";

export default function NavBar() {
  const count = useCart((state) => cartCount(state.cart));

  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 pb-2 pt-6 sm:px-8">
      <Link href="/" className="flex items-center gap-2.5 font-display text-xl font-bold tracking-tight">
        <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden="true">
          <rect x="2" y="7" width="28" height="23" rx="6" fill="#B3420A" />
          <rect x="2" y="2" width="28" height="23" rx="6" fill="#FF6A13" />
          <path d="M12 8v11h9" fill="none" stroke="#15171C" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Lenta Store
      </Link>

      <Link
        href="/cart"
        className="key key-light key-sm"
        aria-label={count > 0 ? `Cart, ${count} ${count === 1 ? "item" : "items"}` : "Cart"}
      >
        <svg viewBox="0 0 24 24" className="h-[1.1rem] w-[1.1rem]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 4h2.2l2.3 11h10.2l2-8H7" />
          <circle cx="9.5" cy="19.5" r="1.4" />
          <circle cx="16.5" cy="19.5" r="1.4" />
        </svg>
        Cart
        {count > 0 && (
          <span className="rounded-md bg-signal px-1.5 py-0.5 text-xs font-bold tabular-nums">
            {count}
          </span>
        )}
      </Link>
    </header>
  );
}
