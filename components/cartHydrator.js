"use client";
import { useEffect } from "react";
import useCart from "@/app/(store)/store";

// Loads the saved cart from localStorage after the first paint.
export default function CartHydrator() {
  useEffect(() => {
    Promise.resolve(useCart.persist.rehydrate()).then(() =>
      useCart.setState({ hydrated: true })
    );
  }, []);

  return null;
}
