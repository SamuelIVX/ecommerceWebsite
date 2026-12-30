/**
 * Regression tests for ProductList sort mapping and non-nested card links.
 */
import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import ProductList from "./ProductList";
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

const ascending = vi.fn();
const descending = vi.fn();

const makeQuery = () => {
  const query = {
    startsWith: () => query,
    eq: () => query,
    hasSome: () => query,
    gt: () => query,
    lt: () => query,
    limit: () => query,
    skip: () => query,
    ascending: (field: string) => {
      ascending(field);
      return query;
    },
    descending: (field: string) => {
      descending(field);
      return query;
    },
    find: async () => ({
      items: [
        {
          _id: "p1",
          slug: "tee",
          name: "Tee",
          price: { price: 25 },
          media: { mainMedia: { image: { url: "https://example.com/tee.jpg" } } },
        },
      ],
      currentPage: 0,
      hasPrev: () => false,
      hasNext: () => false,
    }),
  };
  return query;
};

describe("ProductList", () => {
  beforeEach(() => {
    ascending.mockClear();
    descending.mockClear();
    vi.mocked(wixClientServer).mockResolvedValue({
      products: { queryProducts: makeQuery },
    } as never);
  });

  it("maps 'asc price' sort to priceData.price", async () => {
    render(
      await ProductList({
        categoryId: "cat-1",
        searchParams: { sort: "asc price" },
      })
    );
    expect(ascending).toHaveBeenCalledWith("priceData.price");
  });

  it("maps 'desc price' sort to priceData.price", async () => {
    render(
      await ProductList({
        categoryId: "cat-1",
        searchParams: { sort: "desc price" },
      })
    );
    expect(descending).toHaveBeenCalledWith("priceData.price");
  });

  it("preserves non-price sort fields like lastUpdated", async () => {
    render(
      await ProductList({
        categoryId: "cat-1",
        searchParams: { sort: "asc lastUpdated" },
      })
    );
    expect(ascending).toHaveBeenCalledWith("lastUpdated");
  });

  it("renders Add to Cart as a sibling link rather than nested inside another link", async () => {
    render(await ProductList({ categoryId: "cat-1" }));
    const addLink = screen.getByRole("link", { name: "Add to Cart" });
    expect(addLink).toHaveAttribute("href", "/tee");
    expect(addLink.parentElement?.tagName).not.toBe("A");
    expect(screen.queryByRole("button", { name: "Add to Cart" })).not.toBeInTheDocument();
  });
});
