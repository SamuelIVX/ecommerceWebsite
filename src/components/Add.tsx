"use client";

/**
 * Quantity stepper + add-to-cart button for a concrete product/variant.
 * `stockNumber` limits quantity *increases* only; the CTA can still render
 * when stock is zero. Disables the CTA while the cart store is mutating.
 */
import { useCartStore } from "@/hooks/useCartStore";
import { useWixClient } from "@/hooks/useWixClient";
import { useState } from "react";

/**
 * Quantity stepper and add-to-cart CTA for one product/variant.
 * @param productId - Wix catalog product id.
 * @param variantId - Selected variant id (zero UUID when product has no variants).
 * @param stockNumber - Caps quantity *increases* (does not disable add when zero).
 * @returns The quantity + add-to-cart controls.
 * @example
 * <Add productId={id} variantId={variantId} stockNumber={5} />
 */
const Add = ({
  productId,
  variantId,
  stockNumber,
}: {
  productId: string;
  variantId: string;
  stockNumber: number;
}) => {
  const [quantity, setQuantity] = useState(1);

  const handleQuantity = (type: "i" | "d") => {
    if (type == "d" && quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
    if (type == "i" && quantity < stockNumber) {
      setQuantity((prev) => prev + 1);
    }
  };

  const wixClient = useWixClient();

  const { addItem, isLoading } = useCartStore();

  return (
    <div className="flex flex-col gap-3">
      <h4 className="text-sm font-medium text-ink">Choose a Quantity</h4>
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="h-11 rounded-lg border border-border bg-surface flex items-center justify-between w-32 px-1">
            <button
              type="button"
              className="w-9 h-9 rounded-md flex items-center justify-center text-ink hover:bg-canvas transition-colors duration-150 cursor-pointer disabled:cursor-not-allowed disabled:opacity-30"
              onClick={() => handleQuantity("d")}
            >
              -
            </button>
            <span className="text-sm font-mono tabular-nums text-ink">
              {quantity}
            </span>
            <button
              type="button"
              className="w-9 h-9 rounded-md flex items-center justify-center text-ink hover:bg-canvas transition-colors duration-150 cursor-pointer"
              onClick={() => handleQuantity("i")}
            >
              +
            </button>
          </div>
          {stockNumber < 1 ? (
            <div className="text-xs text-ink-muted">Product is out of stock</div>
          ) : (
            <div className="text-xs text-ink-secondary">
              Only{" "}
              <span className="font-medium font-mono tabular-nums text-brass">
                {stockNumber} items
              </span>{" "}
              left
            </div>
          )}
        </div>
        <button
          type="button"
          onClick={() => addItem(wixClient, productId, variantId, quantity)}
          disabled={isLoading}
          className="h-11 px-6 rounded-lg bg-accent text-white text-sm font-medium hover:bg-accent-hover transition-colors duration-200 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 sm:ml-auto"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default Add;
