/**
 * Behavior tests for NavIcons — profile redirect, dropdown, logout cookie clear,
 * and cart popover toggle with badge visibility.
 */
import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import NavIcons from "./NavIcons";
import { useWixClient } from "@/hooks/useWixClient";
import { useCartStore } from "@/hooks/useCartStore";
import Cookies from "js-cookie";
import { REFRESH_TOKEN_COOKIE } from "@/lib/authCookies";

const push = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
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

vi.mock("js-cookie", () => ({
  default: { remove: vi.fn() },
}));

vi.mock("@/hooks/useWixClient", () => ({
  useWixClient: vi.fn(),
}));

vi.mock("./CartModel", () => ({
  default: () => <div data-testid="cart-model" />,
}));

describe("NavIcons", () => {
  const getCart = vi.fn();
  const logout = vi.fn(async () => ({ logoutUrl: "https://example.com/logout" }));

  beforeEach(() => {
    push.mockClear();
    getCart.mockClear();
    logout.mockClear();
    vi.mocked(Cookies.remove).mockClear();
    useCartStore.setState({ counter: 0, getCart });
  });

  it("redirects unauthenticated profile clicks to /login and hides zero cart badge", () => {
    vi.mocked(useWixClient).mockReturnValue({
      auth: { loggedIn: () => false, logout },
    } as never);

    render(<NavIcons />);
    expect(getCart).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole("button", { name: "Profile" }));
    expect(push).toHaveBeenCalledWith("/login");
    expect(screen.queryByText("0")).not.toBeInTheDocument();
  });

  it("opens profile menu when logged in, toggles cart, and logs out cleanly", async () => {
    const assign = vi.fn();
    Object.defineProperty(window, "location", {
      value: { href: "http://localhost:3000/", assign },
      writable: true,
    });

    vi.mocked(useWixClient).mockReturnValue({
      auth: { loggedIn: () => true, logout },
    } as never);
    useCartStore.setState({ counter: 2, getCart });

    render(<NavIcons />);
    expect(screen.getByText("2")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Shopping cart" }));
    expect(screen.getByTestId("cart-model")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Profile" }));
    expect(screen.queryByTestId("cart-model")).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Browse catalog" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Log out" }));
    await waitFor(() => {
      expect(Cookies.remove).toHaveBeenCalledWith(REFRESH_TOKEN_COOKIE);
      expect(logout).toHaveBeenCalledWith("http://localhost:3000/");
      expect(assign).toHaveBeenCalledWith("https://example.com/logout");
    });
  });
});
