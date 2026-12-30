/**
 * Behavior tests for CustomizeProducts — option selection, completeness gate,
 * stock-gated disabled state, and Color swatch vs button rendering.
 */
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import CustomizeProducts from "./CustomizeProducts";
import type { products } from "@wix/stores";

const addMock = vi.fn();

vi.mock("./Add", () => ({
  default: (props: { productId: string; variantId: string; stockNumber: number }) => {
    addMock(props);
    return (
      <div
        data-testid="add"
        data-variant={props.variantId}
        data-stock={props.stockNumber}
      />
    );
  },
}));

const productOptions = [
  {
    name: "Color",
    choices: [
      { value: "#000000", description: "Black" },
      { value: "#ffffff", description: "White" },
    ],
  },
  {
    name: "Size",
    choices: [
      { value: "S", description: "Small" },
      { value: "M", description: "Medium" },
    ],
  },
] as products.ProductOption[];

const variants = [
  {
    _id: "v-black-s",
    choices: { Color: "Black", Size: "Small" },
    stock: { inStock: true, quantity: 5 },
  },
  {
    _id: "v-black-m",
    choices: { Color: "Black", Size: "Medium" },
    stock: { inStock: false, quantity: 0 },
  },
  {
    _id: "v-white-s",
    choices: { Color: "White", Size: "Small" },
    stock: { inStock: true, quantity: 0 },
  },
] as unknown as products.Variant[];

describe("CustomizeProducts", () => {
  it("does not preselect a variant before all options are chosen", () => {
    render(
      <CustomizeProducts
        productId="p1"
        variants={variants}
        productOptions={productOptions}
      />
    );

    const add = screen.getByTestId("add");
    expect(add).toHaveAttribute(
      "data-variant",
      "00000000-0000-0000-0000-000000000000"
    );
    expect(add).toHaveAttribute("data-stock", "0");
  });

  it("disables out-of-stock choices and selects the matching variant when complete", () => {
    render(
      <CustomizeProducts
        productId="p1"
        variants={variants}
        productOptions={productOptions}
      />
    );

    expect(screen.getByRole("heading", { name: "Choose a Color" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Choose a Size" })).toBeInTheDocument();

    const whiteBtn = screen.getByRole("button", { name: "Color White" });
    expect(whiteBtn).toBeDisabled();
    expect(whiteBtn.querySelector("span[aria-hidden='true']")).toBeInTheDocument();

    const blackBtn = screen.getByRole("button", { name: "Color Black" });
    expect(blackBtn).toHaveAttribute("aria-pressed", "false");
    expect(blackBtn).not.toHaveClass("ring-2", "ring-accent");
    expect(blackBtn.querySelector("span[aria-hidden='true']")).not.toBeInTheDocument();
    fireEvent.click(blackBtn);
    expect(blackBtn).toHaveAttribute("aria-pressed", "true");
    expect(blackBtn).toHaveClass("ring-2", "ring-accent", "ring-offset-2");
    expect(screen.getByText("Black")).toBeInTheDocument();

    // Still incomplete (Size not chosen)
    expect(screen.getByTestId("add")).toHaveAttribute(
      "data-variant",
      "00000000-0000-0000-0000-000000000000"
    );

    const mediumBtn = screen.getByRole("button", { name: "Medium" });
    expect(mediumBtn).toBeDisabled();

    const smallBtn = screen.getByRole("button", { name: "Small" });
    expect(smallBtn).toHaveClass("bg-canvas", "border-border", "text-ink");
    fireEvent.click(smallBtn);
    expect(smallBtn).toHaveAttribute("aria-pressed", "true");
    expect(smallBtn).toHaveClass("bg-accent", "border-accent", "text-white");

    expect(screen.getByTestId("add")).toHaveAttribute("data-variant", "v-black-s");
    expect(screen.getByTestId("add")).toHaveAttribute("data-stock", "5");
  });

  it("treats variants without choices as out of stock", () => {
    render(
      <CustomizeProducts
        productId="p1"
        variants={[{ _id: "v-empty" } as products.Variant]}
        productOptions={[
          {
            name: "Size",
            choices: [{ value: "S", description: "Small" }],
          },
        ] as products.ProductOption[]}
      />
    );

    expect(screen.getByRole("button", { name: "Small" })).toBeDisabled();
  });
});
