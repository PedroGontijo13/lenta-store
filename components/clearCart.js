"use client";
import { useEffect } from "react";
import useCart from "@/app/(store)/store";

// Empties the cart once the saved one has loaded, so the order isn't offered twice.
export default function ClearCart() {
  const hydrated = useCart((state) => state.hydrated);
  const emptyCart = useCart((state) => state.emptyCart);

  useEffect(() => {
    if (hydrated) emptyCart();
  }, [hydrated, emptyCart]);

  return null;
}
