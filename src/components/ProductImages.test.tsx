/**
 * Regression tests for ProductImages fallback handling and thumbnail selection.
 */
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render } from "@testing-library/react";
import ProductImages from "./ProductImages";

vi.mock("next/image", () => ({
  default: (props: React.ImgHTMLAttributes<HTMLImageElement>) => (
    // eslint-disable-next-line @next/next/no-img-element -- test mock for next/image
    <img {...props} alt={props.alt ?? ""} />
  ),
}));

describe("ProductImages", () => {
  it("falls back to /product.png with no thumbnails when items is undefined", () => {
    const { container } = render(<ProductImages items={undefined} />);
    const images = container.querySelectorAll("img");
    expect(images).toHaveLength(1);
    expect(images[0]).toHaveAttribute("src", "/product.png");
  });

  it("falls back to /product.png with no thumbnails when items is empty", () => {
    const { container } = render(<ProductImages items={[]} />);
    const images = container.querySelectorAll("img");
    expect(images).toHaveLength(1);
    expect(images[0]).toHaveAttribute("src", "/product.png");
  });

  it("falls back to /product.png when an item has no image url", () => {
    const { container } = render(<ProductImages items={[{ _id: "1" }]} />);
    const images = container.querySelectorAll("img");
    expect(images).toHaveLength(2);
    expect(images[0]).toHaveAttribute("src", "/product.png");
    expect(images[1]).toHaveAttribute("src", "/product.png");
  });

  it("switches the active image when a thumbnail is clicked", () => {
    const items = [
      { _id: "1", image: { url: "https://example.com/one.jpg" } },
      { _id: "2", image: { url: "https://example.com/two.jpg" } },
    ];
    const { container } = render(<ProductImages items={items} altText="Canvas Tote" />);

    const images = container.querySelectorAll("img");
    const buttons = container.querySelectorAll("button");
    expect(images).toHaveLength(3);
    expect(images[0]).toHaveAttribute("src", "https://example.com/one.jpg");
    expect(images[0]).toHaveAttribute("alt", "Canvas Tote");
    expect(buttons[0]).toHaveAttribute("aria-label", "View image 1");
    expect(buttons[0]).toHaveAttribute("aria-pressed", "true");
    expect(buttons[0]).toHaveClass("border-accent", "ring-1", "ring-accent", "opacity-100");
    expect(buttons[1]).toHaveAttribute("aria-label", "View image 2");
    expect(buttons[1]).toHaveAttribute("aria-pressed", "false");
    expect(buttons[1]).toHaveClass("border-border", "opacity-75");

    fireEvent.click(buttons[1]);
    expect(container.querySelectorAll("img")[0]).toHaveAttribute(
      "src",
      "https://example.com/two.jpg"
    );
    expect(buttons[0]).toHaveAttribute("aria-pressed", "false");
    expect(buttons[1]).toHaveAttribute("aria-pressed", "true");
    expect(buttons[1]).toHaveClass("border-accent", "ring-1", "ring-accent", "opacity-100");

    fireEvent.click(buttons[0]);
    expect(container.querySelectorAll("img")[0]).toHaveAttribute(
      "src",
      "https://example.com/one.jpg"
    );
  });
});
