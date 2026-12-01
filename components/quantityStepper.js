"use client";
import useCart, { MAX_ITEM_QUANTITY } from "@/app/(store)/store";

export default function QuantityStepper({ id, name, quantity }) {
  const setQuantity = useCart((state) => state.setQuantity);

  return (
    <div className="inline-flex items-center gap-1.5">
      <button
        type="button"
        className="key key-light key-sm w-9 px-0"
        onClick={() => setQuantity(id, quantity - 1)}
        aria-label={quantity === 1 ? `Remove ${name} from cart` : `One less ${name}`}
      >
        <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true">
          <path d="M3.5 8h9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>
      <span className="min-w-[2ch] text-center font-display font-semibold tabular-nums" aria-live="polite">
        <span className="sr-only">Quantity: </span>
        {quantity}
      </span>
      <button
        type="button"
        className="key key-light key-sm w-9 px-0 disabled:opacity-40"
        onClick={() => setQuantity(id, quantity + 1)}
        disabled={quantity >= MAX_ITEM_QUANTITY}
        aria-label={`One more ${name}`}
      >
        <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true">
          <path d="M3.5 8h9M8 3.5v9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}
