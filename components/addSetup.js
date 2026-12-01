"use client";
import Link from "next/link";
import useCart from "@/app/(store)/store";

export default function AddSetup({ products }) {
  const addMissing = useCart((state) => state.addMissing);
  const hasAll = useCart((state) =>
    products.every((product) => state.cart.some((item) => item.id === product.id))
  );

  if (hasAll) {
    return (
      <div className="flex flex-wrap items-center gap-4">
        <Link href="/cart" className="key key-signal">
          View cart
        </Link>
        <p className="text-sm text-muted" role="status">
          The full setup is in your cart.
        </p>
      </div>
    );
  }

  return (
    <button type="button" className="key key-signal" onClick={() => addMissing(products)}>
      Add the full setup
    </button>
  );
}
