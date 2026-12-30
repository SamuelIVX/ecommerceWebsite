"use client";

/**
 * Dropdown cart panel — empty state, line items with remove, and a locally
 * computed subtotal (Wix `price.amount` is a string). Mounted from NavIcons.
 */
import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/hooks/useCartStore";
import { formatPrice } from "@/lib/formatPrice";
import { media as wixMedia } from "@wix/sdk";
import { useWixClient } from "@/hooks/useWixClient";

/**
 * Renders the cart popover using `useCartStore` state.
 * @returns Empty-cart message or the line-item list with checkout CTAs.
 * @example
 * // Mounted from NavIcons when the cart icon is toggled open
 * {isCartOpen && <CartModel />}
 */
const CartModel = () => {
  const wixClient = useWixClient();
  const { cart, isLoading, removeItem } = useCartStore();

  const calculateSubtotal = () => {
    return cart.lineItems.reduce((acc, item) => {
      const amount = Number(item.price?.amount) || 0;
      const quantity = Number(item.quantity) || 1;
      return acc + amount * quantity;
    }, 0);
  };

  return (
    <div className="w-[360px] max-w-[calc(100vw-2rem)] absolute p-6 rounded-2xl border border-border shadow-lg bg-surface-elevated top-12 right-0 flex flex-col gap-5 z-30">
      {!cart.lineItems?.length ? (
        <div className="py-4 flex flex-col items-start gap-3">
          <div className="text-sm font-medium text-ink">Cart is Empty</div>
          <p className="text-xs text-ink-muted">
            Add items from the catalog to review your bag here.
          </p>
          <Link
            href="/list?cat=all-products"
            className="text-xs font-medium text-accent hover:text-accent-hover transition-colors duration-200"
          >
            Browse catalog
          </Link>
        </div>
      ) : (
        <>
          <h2 className="text-lg font-medium tracking-tight text-ink">
            Shopping Cart
          </h2>
          {/* LIST */}
          <div className="flex flex-col divide-y divide-border max-h-80 overflow-y-auto">
            {cart.lineItems.map((item) => (
              <div className="flex gap-4 py-4 first:pt-0 last:pb-0" key={item._id}>
                {item.image && (
                  <Image
                    src={wixMedia.getScaledToFillImageUrl(
                      item.image,
                      72,
                      96,
                      {}
                    )}
                    alt=""
                    width={64}
                    height={84}
                    className="object-cover rounded-lg bg-surface-muted border border-border/60 shrink-0"
                  />
                )}
                <div className="flex flex-col justify-between w-full min-w-0">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-sm font-medium text-ink truncate">
                        {item.productName?.original}
                      </h3>
                      <div className="text-xs font-mono tabular-nums text-ink shrink-0 flex items-center gap-1.5">
                        {item.quantity && item.quantity > 1 && (
                          <span className="text-accent font-medium">
                            {item.quantity} x
                          </span>
                        )}
                        <span>{formatPrice(item.price?.amount)}</span>
                      </div>
                    </div>
                    <div className="text-xs text-ink-muted">
                      {item.availability?.status}
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs pt-2">
                    <span className="text-ink-muted font-mono tabular-nums">
                      Qty {item.quantity}
                    </span>
                    <button
                      type="button"
                      className="text-ink-secondary hover:text-danger transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                      disabled={isLoading}
                      onClick={() => removeItem(wixClient, item._id!)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="border-t border-border pt-4 flex flex-col gap-3">
            <div className="flex items-center justify-between text-sm font-medium text-ink">
              <span>Subtotal</span>
              <span className="font-mono tabular-nums">
                {formatPrice(calculateSubtotal())}
              </span>
            </div>
            <p className="text-xs text-ink-muted">
              Shipping and taxes calculated at checkout.
            </p>
            <div className="grid grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                className="h-10 rounded-lg border border-border bg-canvas text-xs font-medium text-ink hover:border-ink-muted transition-colors duration-200 cursor-pointer"
              >
                View Cart
              </button>
              <button
                type="button"
                className="h-10 rounded-lg bg-accent text-white text-xs font-medium hover:bg-accent-hover transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                disabled={isLoading}
              >
                Checkout
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default CartModel;
