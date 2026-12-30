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
    expect(screen.getByRole("heading", { name: "Shop", level: 2 })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Account", level: 2 })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Updates", level: 2 })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "All products" })).toHaveAttribute(
      "href",
      "/list?cat=all-products"
    );
    expect(screen.getByRole("link", { name: "Sign in" })).toHaveAttribute(
      "href",
      "/login"
    );
    expect(screen.getByLabelText("Email address")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Join" })).toBeInTheDocument();
  });
});
