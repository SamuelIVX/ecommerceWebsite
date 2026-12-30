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
  it("falls back to /product.png when items is undefined", () => {
    const { container } = render(<ProductImages items={undefined} />);
    expect(container.querySelector("img")).toHaveAttribute("src", "/product.png");
  });

  it("falls back to /product.png when items is empty", () => {
    const { container } = render(<ProductImages items={[]} />);
    expect(container.querySelector("img")).toHaveAttribute("src", "/product.png");
  });

  it("switches the active image when a thumbnail is clicked", () => {
    const items = [
      { _id: "1", image: { url: "https://example.com/one.jpg" } },
      { _id: "2", image: { url: "https://example.com/two.jpg" } },
    ];
    const { container } = render(<ProductImages items={items} />);

    const images = container.querySelectorAll("img");
    expect(images[0]).toHaveAttribute("src", "https://example.com/one.jpg");

    fireEvent.click(images[2]);
    expect(container.querySelectorAll("img")[0]).toHaveAttribute(
      "src",
      "https://example.com/two.jpg"
    );
  });
});
