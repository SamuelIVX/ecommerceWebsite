/**
 * Smoke test for Navbar — brand link and real primary navigation targets.
 */
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import Navbar from "./Navbar";

vi.mock("next/dynamic", () => ({
  default: () => () => <div data-testid="nav-icons" />,
}));

vi.mock("./SearchBar", () => ({
  default: () => <div data-testid="search-bar" />,
}));

vi.mock("./Menu", () => ({
  default: () => <div data-testid="mobile-menu" />,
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

describe("Navbar", () => {
  it("renders working primary nav links and search/icon slots", () => {
    render(<Navbar />);
    expect(screen.getByRole("link", { name: "Shop" })).toHaveAttribute(
      "href",
      "/list?cat=all-products"
    );
    expect(screen.getByRole("link", { name: "New arrivals" })).toHaveAttribute(
      "href",
      "/list?sort=desc+lastUpdated"
    );
    expect(screen.getByRole("link", { name: "Collections" })).toHaveAttribute(
      "href",
      "/#categories"
    );
    expect(screen.getByTestId("search-bar")).toBeInTheDocument();
    expect(screen.getByTestId("nav-icons")).toBeInTheDocument();
    expect(screen.getByTestId("mobile-menu")).toBeInTheDocument();
  });
});
