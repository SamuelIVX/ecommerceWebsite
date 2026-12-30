"use client";

/**
 * Sticky site header — mobile menu vs desktop nav, SearchBar, and NavIcons.
 * NavIcons is dynamically imported with `ssr: false` because it reads cookies
 * and Wix client state.
 */
import Link from "next/link";
import Menu from "./Menu";
import SearchBar from "./SearchBar";
import dynamic from "next/dynamic";

const NavIcons = dynamic(() => import("./NavIcons"), { ssr: false });

const NAV_LINKS = [
  { href: "/list?cat=all-products", label: "Shop" },
  { href: "/list?sort=desc+lastUpdated", label: "New arrivals" },
  { href: "/#categories", label: "Collections" },
];

/**
 * Responsive Horizon header shared by every page via RootLayout.
 * @returns Header chrome (mobile menu / desktop nav + SearchBar + NavIcons).
 * @example
 * // Mounted from RootLayout
 * <Navbar />
 */
const Navbar = () => {
  return (
    <header className="sticky top-0 z-40 h-16 border-b border-border bg-surface/95 backdrop-blur-sm">
      <div className="h-full max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">
        {/* MOBILE */}
        <div className="h-full flex items-center justify-between md:hidden">
          <Link
            href="/"
            className="flex items-center gap-2 text-lg font-medium tracking-tight text-ink"
          >
            <span
              className="w-2 h-2 rounded-full bg-accent"
              aria-hidden="true"
            />
            <span>Horizon</span>
          </Link>
          <Menu />
        </div>
        {/* DESKTOP */}
        <div className="hidden md:flex items-center justify-between gap-8 h-full">
          <div className="flex items-center gap-10">
            <Link
              href="/"
              className="flex items-center gap-2.5 text-lg font-medium tracking-tight text-ink whitespace-nowrap"
            >
              <span
                className="w-2 h-2 rounded-full bg-accent"
                aria-hidden="true"
              />
              <span>Horizon</span>
            </Link>
            <nav aria-label="Primary" className="hidden lg:flex items-center gap-6">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-sm text-ink-secondary hover:text-accent transition-colors duration-200 whitespace-nowrap"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
          <div className="flex items-center justify-end gap-6 flex-1 max-w-xl">
            <SearchBar />
            <NavIcons />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
