/**
 * Behavior tests for Add — quantity stepper bounds, stock message, and cart call.
 */
import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import Add from "./Add";
import { useCartStore } from "@/hooks/useCartStore";
import { useWixClient } from "@/hooks/useWixClient";

vi.mock("@/hooks/useWixClient", () => ({
  useWixClient: vi.fn(),
}));

describe("Add", () => {
  const wixClient = { currentCart: {} };
  const addItem = vi.fn();

  beforeEach(() => {
    addItem.mockReset();
    vi.mocked(useWixClient).mockReturnValue(wixClient as never);
    useCartStore.setState({
      cart: { lineItems: [] },
      isLoading: false,
      counter: 0,
      addItem,
    });
  });

  it("increments up to stockNumber and decrements down to 1", () => {
    render(<Add productId="p1" variantId="v1" stockNumber={2} />);
    const minus = screen.getByRole("button", { name: "-" });
    const plus = screen.getByRole("button", { name: "+" });

    // Cannot go below 1
    fireEvent.click(minus);
    fireEvent.click(screen.getByRole("button", { name: "Add to Cart" }));
    expect(addItem).toHaveBeenLastCalledWith(wixClient, "p1", "v1", 1);

    // Increment to 2, capped at stockNumber (2)
    fireEvent.click(plus);
    fireEvent.click(plus);
    fireEvent.click(screen.getByRole("button", { name: "Add to Cart" }));
    expect(addItem).toHaveBeenLastCalledWith(wixClient, "p1", "v1", 2);

    // Decrement back to 1
    fireEvent.click(minus);
    fireEvent.click(screen.getByRole("button", { name: "Add to Cart" }));
    expect(addItem).toHaveBeenLastCalledWith(wixClient, "p1", "v1", 1);
  });

  it("shows remaining stock count when in stock and out-of-stock message when zero", () => {
    const { rerender } = render(<Add productId="p1" variantId="v1" stockNumber={1} />);
    expect(screen.getByText("1 items")).toBeInTheDocument();
    expect(screen.queryByText("Product is out of stock")).not.toBeInTheDocument();

    rerender(<Add productId="p1" variantId="v1" stockNumber={0} />);
    expect(screen.getByText("Product is out of stock")).toBeInTheDocument();
    expect(screen.queryByText(/items/)).not.toBeInTheDocument();
  });

  it("disables Add to Cart while loading", () => {
    useCartStore.setState({ isLoading: true });
    render(<Add productId="p1" variantId="v1" stockNumber={5} />);
    expect(screen.getByRole("button", { name: "Add to Cart" })).toBeDisabled();
  });
});
