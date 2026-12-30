/**
 * Behavior tests for Menu — toggle drawer, real links, and live cart count.
 */
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import Menu from "./Menu";
import { useCartStore } from "@/hooks/useCartStore";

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

describe("Menu", () => {
  it("opens, displays live cart count, and closes on link click or toggle", () => {
    useCartStore.setState({ counter: 3 });
    render(<Menu />);

    const openBtn = screen.getByRole("button", { name: "Open menu" });
    expect(openBtn).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("navigation", { name: "Mobile" })).not.toBeInTheDocument();

    fireEvent.click(openBtn);
    expect(openBtn).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("button", { name: "Close menu" })).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: "Mobile" })).toBeInTheDocument();
    expect(screen.getByText("Bag items: 3")).toBeInTheDocument();

    const expectedLinks = [
      ["Home", "/"],
      ["Shop", "/list?cat=all-products"],
      ["New arrivals", "/list?sort=desc+lastUpdated"],
      ["Collections", "/#categories"],
      ["Account", "/login"],
    ];
    for (const [name, href] of expectedLinks) {
      expect(screen.getByRole("link", { name })).toHaveAttribute("href", href);
    }

    fireEvent.click(screen.getByRole("link", { name: "Shop" }));
    expect(screen.queryByRole("navigation", { name: "Mobile" })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    fireEvent.click(screen.getByRole("button", { name: "Close menu" }));
    expect(screen.queryByRole("navigation", { name: "Mobile" })).not.toBeInTheDocument();
  });
});
