/**
 * Site footer with brand blurb, working storefront links, newsletter signup,
 * and demo-store notice.
 */
import Image from "next/image";
import Link from "next/link";

const FOOTER_GROUPS = [
  {
    title: "Shop",
    links: [
      { href: "/list?cat=all-products", label: "All products" },
      { href: "/list?sort=desc+lastUpdated", label: "New arrivals" },
      { href: "/#categories", label: "Collections" },
      { href: "/#featured", label: "Featured" },
    ],
  },
  {
    title: "Account",
    links: [
      { href: "/login", label: "Sign in" },
      { href: "/list?type=physical", label: "Physical goods" },
      { href: "/list?type=digital", label: "Digital goods" },
    ],
  },
  {
    title: "Project",
    links: [
      { href: "/", label: "Home" },
      { href: "https://github.com/SamuelIVX/ecommerceWebsite", label: "Source code" },
    ],
  },
];

/**
 * Shared footer rendered by RootLayout.
 * @returns Quiet sage-tinted footer with links, newsletter input, and payment marks.
 * @example
 * <Footer />
 */
const Footer = () => {
  return (
    <footer className="mt-20 border-t border-forest-soft bg-forest text-sm text-[#e6f0ea]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] gap-12">
          {/* BRAND */}
          <div className="flex flex-col gap-4 max-w-xs">
            <Link
              href="/"
              className="flex items-center gap-2 text-lg font-medium tracking-tight text-white w-max"
            >
              <span
                className="w-2 h-2 rounded-full bg-[#4ade9b]"
                aria-hidden="true"
              />
              <span>Horizon</span>
            </Link>
            <p className="text-[#b7d3c5] leading-relaxed">
              Everyday apparel and objects curated in a Next.js and Wix headless
              storefront demo. Checkout is intentionally not implemented.
            </p>
            <div className="flex items-center gap-4 pt-2 opacity-80 invert">
              <Image src="/instagram.png" alt="Instagram" width={16} height={16} />
              <Image src="/x.png" alt="X" width={16} height={16} />
              <Image src="/youtube.png" alt="YouTube" width={16} height={16} />
              <Image src="/pinterest.png" alt="Pinterest" width={16} height={16} />
            </div>
          </div>

          {/* LINKS */}
          <div className="grid grid-cols-2 gap-8 lg:contents">
            {FOOTER_GROUPS.slice(0, 2).map((group) => (
              <div key={group.title} className="flex flex-col gap-4">
                <h2 className="text-sm font-medium text-white">{group.title}</h2>
                <ul className="flex flex-col gap-3">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-[#b7d3c5] hover:text-white transition-colors duration-200"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* NEWSLETTER */}
          <div className="flex flex-col gap-4">
            <h2 className="text-sm font-medium text-white">Updates</h2>
            <p className="text-[#b7d3c5] leading-relaxed">
              Seasonal drops and collection notes, delivered once a month.
            </p>
            <form className="flex gap-2">
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                placeholder="Email address"
                className="flex-1 h-10 px-3 rounded-lg bg-forest-soft border border-white/20 text-sm text-white placeholder:text-[#9ec2b0] focus:border-[#4ade9b] outline-none transition-colors duration-200"
              />
              <button
                type="button"
                className="h-10 px-4 rounded-lg bg-[#e6f4ee] text-forest text-sm font-medium hover:bg-white transition-colors duration-200 cursor-pointer"
              >
                Join
              </button>
            </form>
            <div className="flex items-center gap-3 pt-2 opacity-85">
              <Image src="/visa.png" alt="Visa" width={36} height={18} />
              <Image src="/mastercard.png" alt="Mastercard" width={36} height={18} />
              <Image src="/paypal.png" alt="PayPal" width={36} height={18} />
              <Image src="/discover.png" alt="Discover" width={36} height={18} />
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#9ec2b0]">
          <div>© 2026 Horizon · Portfolio demo storefront</div>
          <div className="flex items-center gap-6 font-mono tabular-nums">
            <span>United States · EN</span>
            <span>USD ($)</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
