"use client";
import { useEffect } from "react";
import useCart from "@/app/(store)/store";

// Loads the saved cart from localStorage after the first paint.
export default function CartHydrator() {
  useEffect(() => {
    // `persist` is missing when the browser blocks storage; the cart then
    // simply lives in memory for this visit.
    Promise.resolve(useCart.persist?.rehydrate())
      .catch(() => {})
      .finally(() => useCart.setState({ hydrated: true }));
  }, []);

  return null;
}
