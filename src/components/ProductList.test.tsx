/**
 * Regression tests for ProductList query building, sort mapping, rendering, and non-nested links.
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

vi.mock("./Pagination", () => ({
  default: ({
    currentPage,
    hasPrev,
    hasNext,
  }: {
    currentPage: number;
    hasPrev: boolean;
    hasNext: boolean;
  }) => (
    <div
      data-testid="pagination"
      data-page={currentPage}
      data-prev={String(hasPrev)}
      data-next={String(hasNext)}
    />
  ),
}));

vi.mock("@/lib/wixClientServer", () => ({
  wixClientServer: vi.fn(),
}));

const startsWith = vi.fn();
const hasSome = vi.fn();
const inFilter = vi.fn();
const gt = vi.fn();
const lt = vi.fn();
const limit = vi.fn();
const skip = vi.fn();
const ascending = vi.fn();
const descending = vi.fn();

const defaultItem = {
  _id: "p1",
  slug: "tee",
  name: "Tee",
  price: { price: 25 },
  media: {
    mainMedia: { image: { url: "https://example.com/tee.jpg" } },
    items: [
      { image: { url: "https://example.com/tee-1.jpg" } },
      { image: { url: "https://example.com/tee-2.jpg" } },
    ],
  },
  additionalInfoSections: [
    { title: "shortDesc", description: "<b>Soft cotton</b><script>alert(1)</script>" },
  ],
};

const makeQuery = (items = [defaultItem]) => {
  const query = {
    startsWith: (...args: unknown[]) => {
      startsWith(...args);
      return query;
    },
    hasSome: (...args: unknown[]) => {
      hasSome(...args);
      return query;
    },
    in: (...args: unknown[]) => {
      inFilter(...args);
      return query;
    },
    gt: (...args: unknown[]) => {
      gt(...args);
      return query;
    },
    lt: (...args: unknown[]) => {
      lt(...args);
      return query;
    },
    limit: (...args: unknown[]) => {
      limit(...args);
      return query;
    },
    skip: (...args: unknown[]) => {
      skip(...args);
      return query;
    },
    ascending: (field: string) => {
      ascending(field);
      return query;
    },
    descending: (field: string) => {
      descending(field);
      return query;
    },
    find: async () => ({
      items,
      currentPage: 1,
      hasPrev: () => true,
      hasNext: () => true,
    }),
  };
  return query;
};

describe("ProductList", () => {
  beforeEach(() => {
    for (const fn of [
      startsWith,
      hasSome,
      inFilter,
      gt,
      lt,
      limit,
      skip,
      ascending,
      descending,
    ]) {
      fn.mockClear();
    }
    vi.mocked(wixClientServer).mockResolvedValue({
      products: { queryProducts: () => makeQuery() },
    } as never);
  });

  it("applies default query filters when no searchParams are given", async () => {
    render(await ProductList({ categoryId: "cat-1" }));

    expect(startsWith).toHaveBeenCalledWith("name", "");
    expect(hasSome).toHaveBeenCalledWith("collectionIds", ["cat-1"]);
    expect(inFilter).toHaveBeenCalledWith("productType", ["physical", "digital"]);
    expect(gt).toHaveBeenCalledWith("priceData.price", 0);
    expect(lt).toHaveBeenCalledWith("priceData.price", 999999);
    expect(limit).toHaveBeenCalledWith(8);
    expect(skip).toHaveBeenCalledWith(0);
    expect(ascending).not.toHaveBeenCalled();
    expect(descending).not.toHaveBeenCalled();
    expect(screen.queryByTestId("pagination")).not.toBeInTheDocument();
  });

  it("passes explicit search filters, limit, page skip, and shows pagination", async () => {
    render(
      await ProductList({
        categoryId: "cat-1",
        limit: 4,
        searchParams: {
          name: "shoe",
          type: "digital",
          min: 10,
          max: 100,
          page: "2",
          cat: "shoes",
        },
      })
    );

    expect(startsWith).toHaveBeenCalledWith("name", "shoe");
    expect(inFilter).toHaveBeenCalledWith("productType", ["digital"]);
    expect(gt).toHaveBeenCalledWith("priceData.price", 10);
    expect(lt).toHaveBeenCalledWith("priceData.price", 100);
    expect(limit).toHaveBeenCalledWith(4);
    expect(skip).toHaveBeenCalledWith(8);
    expect(screen.getByTestId("pagination")).toHaveAttribute("data-page", "1");
  });

  it("shows pagination when searching by name without cat", async () => {
    render(
      await ProductList({
        categoryId: "cat-1",
        searchParams: { name: "tee" },
      })
    );
    expect(screen.getByTestId("pagination")).toBeInTheDocument();
  });

  it("maps 'asc price' sort to priceData.price", async () => {
    render(
      await ProductList({
        categoryId: "cat-1",
        searchParams: { sort: "asc price" },
      })
    );
    expect(ascending).toHaveBeenCalledWith("priceData.price");
    expect(descending).not.toHaveBeenCalled();
  });

  it("maps 'desc price' sort to priceData.price", async () => {
    render(
      await ProductList({
        categoryId: "cat-1",
        searchParams: { sort: "desc price" },
      })
    );
    expect(descending).toHaveBeenCalledWith("priceData.price");
    expect(ascending).not.toHaveBeenCalled();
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

  it("ignores malformed sort values missing a field", async () => {
    render(
      await ProductList({
        categoryId: "cat-1",
        searchParams: { sort: "asc" },
      })
    );
    expect(ascending).not.toHaveBeenCalled();
    expect(descending).not.toHaveBeenCalled();
  });

  it("renders product details, sanitized shortDesc, and View product as a sibling link", async () => {
    const { container } = render(await ProductList({ categoryId: "cat-1" }));

    expect(screen.getByText("Tee")).toBeInTheDocument();
    expect(screen.getByText("$25.00")).toBeInTheDocument();
    expect(screen.getByText("Soft cotton")).toBeInTheDocument();
    expect(container.querySelector("script")).toBeNull();

    const imgs = container.querySelectorAll("img");
    expect(imgs[0]).toHaveAttribute("src", "https://example.com/tee.jpg");
    expect(imgs[1]).toHaveAttribute("src", "https://example.com/tee-2.jpg");

    const viewLink = screen.getByRole("link", { name: "View product" });
    expect(viewLink).toHaveAttribute("href", "/tee");
    expect(viewLink.parentElement?.tagName).not.toBe("A");
    expect(
      screen.queryByRole("button", { name: "View product" })
    ).not.toBeInTheDocument();
  });

  it("falls back to /product.png when main and secondary media are missing", async () => {
    vi.mocked(wixClientServer).mockResolvedValue({
      products: {
        queryProducts: () =>
          makeQuery([
            {
              _id: "p2",
              slug: "plain",
              name: "Plain",
              price: { price: 10 },
              media: { mainMedia: undefined, items: [] },
            } as unknown as typeof defaultItem,
          ]),
      },
    } as never);

    const { container } = render(await ProductList({ categoryId: "cat-1" }));
    const imgs = container.querySelectorAll("img");
    expect(imgs[0]).toHaveAttribute("src", "/product.png");
    expect(imgs[1]).toHaveAttribute("src", "/product.png");
  });
});
