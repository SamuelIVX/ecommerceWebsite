/**
 * Smoke test for Footer — semantic headings, working links, and newsletter form.
 */
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import Footer from "./Footer";

vi.mock("next/image", () => ({
  default: (props: React.ImgHTMLAttributes<HTMLImageElement>) => (
    // eslint-disable-next-line @next/next/no-img-element -- test mock for next/image
    <img {...props} alt={props.alt ?? ""} />
  ),
}));

vi.mock("next/link", () => ({
  default: ({
    href,
    children,
    ...props
  }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

describe("Footer", () => {
  it("uses level-2 section headings and real storefront links", () => {
    render(<Footer />);
    expect(screen.queryByRole("heading", { level: 1 })).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Horizon" })).toHaveAttribute("href", "/");
    expect(screen.getByRole("heading", { name: "Shop", level: 2 })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Account", level: 2 })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Updates", level: 2 })).toBeInTheDocument();

    const expectedLinks = [
      ["All products", "/list?cat=all-products"],
      ["New arrivals", "/list?sort=desc+lastUpdated"],
      ["Collections", "/#categories"],
      ["Featured", "/#featured"],
      ["Sign in", "/login"],
      ["Physical goods", "/list?type=physical"],
      ["Digital goods", "/list?type=digital"],
    ];
    for (const [name, href] of expectedLinks) {
      expect(screen.getByRole("link", { name })).toHaveAttribute("href", href);
    }

    const emailInput = screen.getByLabelText("Email address");
    expect(emailInput).toHaveAttribute("type", "email");
    expect(emailInput).toHaveAttribute("placeholder", "Email address");
    expect(screen.getByRole("button", { name: "Join" })).toHaveAttribute("type", "button");

    const expectedImages = [
      ["Instagram", "/instagram.png"],
      ["X", "/x.png"],
      ["YouTube", "/youtube.png"],
      ["Pinterest", "/pinterest.png"],
      ["Visa", "/visa.png"],
      ["Mastercard", "/mastercard.png"],
      ["PayPal", "/paypal.png"],
      ["Discover", "/discover.png"],
    ];
    for (const [alt, src] of expectedImages) {
      expect(screen.getByAltText(alt)).toHaveAttribute("src", src);
    }

    expect(screen.getByText(/Checkout is intentionally not implemented/)).toBeInTheDocument();
    expect(screen.getByText("© 2026 Horizon · Portfolio demo storefront")).toBeInTheDocument();
    expect(screen.getByText("United States · EN")).toBeInTheDocument();
    expect(screen.getByText("USD ($)")).toBeInTheDocument();
  });
});
