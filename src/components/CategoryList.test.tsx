/**
 * Regression tests for CategoryList fallback image path.
 */
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import CategoryList from "./CategoryList";
import { wixClientServer } from "@/lib/wixClientServer";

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

vi.mock("@/lib/wixClientServer", () => ({
  wixClientServer: vi.fn(),
}));

describe("CategoryList", () => {
  it("uses absolute /category.png fallback when a collection has no media", async () => {
    vi.mocked(wixClientServer).mockResolvedValue({
      collections: {
        queryCollections: () => ({
          find: async () => ({
            items: [{ _id: "c1", slug: "shoes", name: "Shoes", media: {} }],
          }),
        }),
      },
    } as never);

    const { container } = render(await CategoryList());
    expect(container.querySelector("img")).toHaveAttribute("src", "/category.png");
    expect(screen.getByRole("heading", { name: "Shoes" })).toHaveClass("text-xl");
  });
});
