"use client";

/**
 * Mobile navigation drawer toggled from the header menu button.
 */
import Link from "next/link";
import { useState } from "react";
import { useCartStore } from "@/hooks/useCartStore";
import { CloseIcon, MenuIcon } from "./Icons";

const MOBILE_LINKS = [
  { href: "/", label: "Home" },
  { href: "/list?cat=all-products", label: "Shop" },
  { href: "/list?sort=desc+lastUpdated", label: "New arrivals" },
  { href: "/#categories", label: "Collections" },
  { href: "/login", label: "Account" },
];

/**
 * Compact mobile menu for the navbar with live cart count.
 * @returns Menu toggle button and slide-over navigation panel.
 * @example
 * <Menu />
 */
const Menu = () => {
  const [open, setOpen] = useState(false);
  const { counter } = useCartStore();

  return (
    <div>
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="w-9 h-9 rounded-lg flex items-center justify-center text-ink hover:bg-surface transition-colors duration-200 cursor-pointer"
      >
        {open ? <CloseIcon /> : <MenuIcon />}
      </button>
      {open && (
        <nav
          aria-label="Mobile"
          className="absolute left-0 top-16 w-full h-[calc(100svh-64px)] bg-canvas border-t border-border px-6 py-8 flex flex-col gap-2 z-40"
        >
          {MOBILE_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className="py-3 text-xl font-medium tracking-tight text-ink border-b border-border/70 hover:text-accent transition-colors duration-200"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-6 text-sm text-ink-muted font-mono tabular-nums">
            Bag items: {counter}
          </div>
        </nav>
      )}
    </div>
  );
};

export default Menu;
