"use client";

import { useState } from "react";
import { useCart, type CartLine } from "@/components/cart-provider";

type Props = {
  product: Omit<CartLine, "quantity">;
  stock: number;
  compact?: boolean;
  showQuantity?: boolean;
};

export function AddToCart({ product, stock, compact = false, showQuantity = false }: Props) {
  const { add } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const soldOut = stock <= 0;

  function handleAdd() {
    if (soldOut) return;
    add(product, quantity);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  }

  if (compact) {
    return (
      <button
        type="button"
        onClick={handleAdd}
        disabled={soldOut}
        className={`btn w-full ${added ? "btn-light" : "btn-primary"} !py-2 !text-[13px]`}
        aria-label={`Add ${product.name} to cart`}
      >
        {soldOut ? "Out of stock" : added ? "Added ✓" : "Add to cart"}
      </button>
    );
  }

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      {showQuantity && (
        <div className="inline-flex w-fit items-center rounded-xl border border-white/12 bg-white/5">
          <button
            type="button"
            onClick={() => setQuantity((value) => Math.max(1, value - 1))}
            className="grid h-11 w-11 place-items-center text-lg text-white/70 transition hover:text-white"
            aria-label="Decrease quantity"
          >
            −
          </button>
          <span className="w-8 text-center text-sm font-semibold">{quantity}</span>
          <button
            type="button"
            onClick={() => setQuantity((value) => Math.min(10, value + 1))}
            className="grid h-11 w-11 place-items-center text-lg text-white/70 transition hover:text-white"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
      )}
      <button
        type="button"
        onClick={handleAdd}
        disabled={soldOut}
        className={`btn ${added ? "btn-light" : "btn-primary"} w-full sm:w-auto !px-7 !py-3`}
      >
        {soldOut ? "Out of stock" : added ? "Added to cart ✓" : "Add to cart"}
      </button>
    </div>
  );
}
