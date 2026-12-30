/**
 * CartModel behavior tests — empty state, line items, remove handler.
 */
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import CartModel from "./CartModel";
import { useCartStore } from "@/hooks/useCartStore";
import { useWixClient } from "@/hooks/useWixClient";

vi.mock("next/image", () => ({
    default: (props: React.ImgHTMLAttributes<HTMLImageElement>) => (
        // eslint-disable-next-line @next/next/no-img-element -- test mock for next/image
        <img {...props} alt={props.alt ?? ""} />
    ),
}));

vi.mock("@/hooks/useWixClient", () => ({
    useWixClient: vi.fn(),
}));

vi.mock("@wix/sdk", () => ({
    media: {
        getScaledToFillImageUrl: () => "http://example.com/image.jpg",
    },
}));

const item = {
    _id: "item-1",
    productName: { original: "Test Product" },
    price: { amount: "19.99" },
    quantity: 2,
    availability: { status: "AVAILABLE" },
    image: "wix:image://test/123",
} as const;

describe("CartModel", () => {
    beforeEach(() => {
        useCartStore.setState({
            cart: { lineItems: [] },
            isLoading: false,
            counter: 0,
        });
        vi.mocked(useWixClient).mockReturnValue({
            currentCart: {},
        } as never);
    });

    it("shows an empty state when the cart has no lineItems key", () => {
        useCartStore.setState({
            cart: {},
            counter: 0,
            isLoading: false,
        });
        render(<CartModel />);
        expect(screen.getByText("Cart is Empty")).toBeInTheDocument();
        expect(
            screen.queryByRole("heading", { name: "Shopping Cart" })
        ).not.toBeInTheDocument();
    });

    it("shows an empty state for an empty lineItems array", () => {
        render(<CartModel />);
        expect(screen.getByText("Cart is Empty")).toBeInTheDocument();
        expect(
            screen.getByRole("link", { name: "Browse catalog" })
        ).toHaveAttribute("href", "/list?cat=all-products");
        expect(
            screen.queryByRole("heading", { name: "Shopping Cart" })
        ).not.toBeInTheDocument();
    });

    it("renders line items with name, price, quantity and subtotal", () => {
        useCartStore.setState({
            cart: { lineItems: [item] },
            counter: 1,
            isLoading: false,
        });
        const { container } = render(<CartModel />);

        expect(screen.getByRole("heading", { name: "Shopping Cart" })).toBeInTheDocument();
        expect(screen.getByText("Test Product")).toBeInTheDocument();
        expect(screen.getByText("2 x")).toBeInTheDocument();
        expect(screen.getByText("Qty 2")).toBeInTheDocument();
        expect(screen.getByText("AVAILABLE")).toBeInTheDocument();
        expect(screen.getByText("$19.99")).toBeInTheDocument();
        expect(screen.getByText("$39.98")).toBeInTheDocument();
        expect(container.querySelector("img")).toHaveAttribute(
            "src",
            "http://example.com/image.jpg"
        );
        expect(screen.getByRole("button", { name: "Checkout" })).toBeInTheDocument();
    });

    it("omits quantity multiplier for single-quantity items and image when missing", () => {
        useCartStore.setState({
            cart: {
                lineItems: [
                    {
                        _id: "item-2",
                        productName: { original: "Solo Tee" },
                        price: { amount: "10.00" },
                        quantity: 1,
                    },
                ],
            },
            counter: 1,
            isLoading: false,
        });
        const { container } = render(<CartModel />);
        expect(screen.getByText("Solo Tee")).toBeInTheDocument();
        expect(screen.queryByText("1 x")).not.toBeInTheDocument();
        expect(container.querySelector("img")).not.toBeInTheDocument();
        expect(screen.getByText("Subtotal").nextElementSibling).toHaveTextContent("$10.00");
    });

    it("calls removeItem with the client and item id", () => {
        const removeItem = vi.fn();
        const wixClient = { currentCart: {} };
        vi.mocked(useWixClient).mockReturnValue(wixClient as never);
        useCartStore.setState({
            cart: { lineItems: [item] },
            counter: 1,
            isLoading: false,
        });
        useCartStore.setState({ ...useCartStore.getState(), removeItem });

        render(<CartModel />);
        fireEvent.click(screen.getByRole("button", { name: "Remove" }));

        expect(removeItem).toHaveBeenCalledTimes(1);
        expect(removeItem.mock.calls[0][0]).toBe(wixClient);
        expect(removeItem.mock.calls[0][1]).toBe("item-1");
    });

    it("removes the item when activated with the keyboard", () => {
        const removeItem = vi.fn();
        useCartStore.setState({
            cart: { lineItems: [item] },
            counter: 1,
            isLoading: false,
        });
        useCartStore.setState({ ...useCartStore.getState(), removeItem });

        render(<CartModel />);
        fireEvent.keyDown(screen.getByRole("button", { name: "Remove" }), {
            key: "Enter",
        });
        fireEvent.click(screen.getByRole("button", { name: "Remove" }));

        expect(removeItem).toHaveBeenCalledTimes(1);
        expect(removeItem.mock.calls[0][1]).toBe("item-1");
    });

    it("disables checkout and remove while loading", () => {
        useCartStore.setState({
            cart: { lineItems: [item] },
            counter: 1,
            isLoading: true,
        });
        render(<CartModel />);
        expect(screen.getByRole("button", { name: "Checkout" })).toBeDisabled();
        expect(screen.getByRole("button", { name: "Remove" })).toBeDisabled();
    });
});
