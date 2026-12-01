"use client";
import Link from "next/link";
import useCart from "@/app/(store)/store";
import QuantityStepper from "./quantityStepper";

// "Add to cart" until the product is in the cart, then a quantity stepper.
export default function AddToCart({ product, showCartLink = false }) {
  const addItem = useCart((state) => state.addItem);
  const quantity = useCart(
    (state) => state.cart.find((item) => item.id === product.id)?.quantity ?? 0
  );

  if (quantity === 0) {
    return (
      <button type="button" className="key" onClick={() => addItem(product)}>
        Add to cart
      </button>
    );
  }

  return (
    <div className="flex min-h-[calc(2.75rem+5px)] flex-wrap items-center gap-x-4 gap-y-2">
      <QuantityStepper id={product.id} name={product.name} quantity={quantity} />
      {showCartLink ? (
        <Link href="/cart" className="key key-signal">
          View cart
        </Link>
      ) : (
        <span className="text-sm text-muted">In cart</span>
      )}
    </div>
  );
}
