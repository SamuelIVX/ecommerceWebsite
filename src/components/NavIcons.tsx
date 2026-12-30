"use client";

/**
 * Navbar profile / notifications / bag controls. Loads the cart on mount, opens
 * CartModel, and handles logout (clears `refreshToken` cookie). SECURITY:
 * logout clears the refresh token cookie.
 */
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import CartModel from "./CartModel";
import { useWixClient } from "@/hooks/useWixClient";
import Cookies from "js-cookie";
import { useCartStore } from "@/hooks/useCartStore";
import { REFRESH_TOKEN_COOKIE } from "@/lib/authCookies";
import { BagIcon, BellIcon, UserIcon } from "./Icons";

/**
 * Profile menu + cart badge; redirects unauthenticated profile clicks to /login.
 * SECURITY: logout clears the `refreshToken` cookie before Wix logout redirect.
 * @returns Navbar icon cluster (profile, notifications, cart).
 * @example
 * // Used in the desktop Navbar branch (md+); mobile uses Menu instead
 * <NavIcons />
 */
const NavIcons = () => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();

  const wixClient = useWixClient();
  const isLoggedIn = wixClient.auth.loggedIn();

  const handleProfile = () => {
    if (!isLoggedIn) {
      router.push("/login");
    } else {
      setIsProfileOpen((prev) => !prev);
      setIsCartOpen(false);
    }
  };

  const handleLogout = async () => {
    setIsLoading(true);
    Cookies.remove(REFRESH_TOKEN_COOKIE);
    const { logoutUrl } = await wixClient.auth.logout(window.location.href);
    setIsLoading(false);
    setIsProfileOpen(false);
    window.location.assign(logoutUrl);
  };

  const { counter, getCart } = useCartStore();

  useEffect(() => {
    getCart(wixClient);
  }, [wixClient, getCart]);

  return (
    <div className="flex items-center gap-2 relative">
      <button
        type="button"
        onClick={handleProfile}
        className="w-9 h-9 rounded-lg flex items-center justify-center text-ink-secondary hover:text-ink hover:bg-surface transition-colors duration-200 cursor-pointer"
        aria-label="Profile"
        aria-expanded={isProfileOpen}
      >
        <UserIcon />
      </button>
      {isProfileOpen && (
        <div className="absolute right-10 top-12 w-44 p-2 rounded-xl border border-border bg-surface-elevated text-sm shadow-sm z-30">
          <Link
            href="/list?cat=all-products"
            className="block px-3 py-2 rounded-lg text-ink-secondary hover:bg-surface hover:text-ink transition-colors duration-200"
            onClick={() => setIsProfileOpen(false)}
          >
            Browse catalog
          </Link>
          <button
            type="button"
            className="w-full text-left px-3 py-2 rounded-lg text-ink-secondary hover:bg-surface hover:text-accent transition-colors duration-200 cursor-pointer"
            onClick={handleLogout}
          >
            {isLoading ? "Logging out..." : "Log out"}
          </button>
        </div>
      )}
      <button
        type="button"
        className="w-9 h-9 rounded-lg flex items-center justify-center text-ink-secondary hover:text-ink hover:bg-surface transition-colors duration-200 cursor-pointer"
        aria-label="Notifications"
      >
        <BellIcon />
      </button>
      <button
        type="button"
        className="relative w-9 h-9 rounded-lg flex items-center justify-center text-ink-secondary hover:text-ink hover:bg-surface transition-colors duration-200 cursor-pointer"
        onClick={() => {
          setIsCartOpen((prev) => !prev);
          setIsProfileOpen(false);
        }}
        aria-label="Shopping cart"
        aria-expanded={isCartOpen}
      >
        <BagIcon />
        {counter > 0 && (
          <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 bg-accent rounded-full text-white text-[11px] font-medium font-mono tabular-nums flex items-center justify-center leading-none">
            {counter}
          </span>
        )}
      </button>
      {isCartOpen && <CartModel />}
    </div>
  );
};

export default NavIcons;
