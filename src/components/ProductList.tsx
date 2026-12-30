/**
 * Server component that queries Wix products with optional name/type/price/sort
 * filters and pagination. Sanitizes the `shortDesc` additional-info HTML via
 * DOMPurify before `dangerouslySetInnerHTML`.
 */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { wixClientServer } from "@/lib/wixClientServer";
import { formatPrice } from "@/lib/formatPrice";
import { products } from "@wix/stores";
import Image from "next/image";
import Link from "next/link";
import DOMPurify from "isomorphic-dompurify";
import Pagination from "./Pagination";

const PRODUCT_PER_PAGE = 8;

/**
 * Queries Wix and renders a 4-column product card grid (optional filters + pagination).
 * @param categoryId - Wix collection id to filter products.
 * @param limit - Optional page size override (default 8).
 * @param searchParams - Optional list filters (`name`, `type`, `min`, `max`, `sort`, `page`);
 *   `cat` is only a category-page marker that enables pagination (not a Wix filter).
 * @returns Product card grid, with pagination on category pages or name search.
 * @example
 * <ProductList categoryId={collectionId} limit={4} />
 * <ProductList categoryId={cat.collection?._id!} searchParams={searchParams} />
 */
const ProductList = async ({
  categoryId,
  limit,
  searchParams,
}: {
  categoryId: string;
  limit?: number;
  searchParams?: any;
}) => {
  const wixClient = await wixClientServer();
  const params = await searchParams;

  let productQuery = wixClient.products
    .queryProducts()
    .startsWith("name", params?.name || "")
    .hasSome("collectionIds", [categoryId])
    .in(
      "productType",
      params?.type ? [params.type] : ["physical", "digital"]
    )
    .gt("priceData.price", params?.min || 0)
    .lt("priceData.price", params?.max || 999999)
    .limit(limit || PRODUCT_PER_PAGE)
    .skip(
      params?.page ? parseInt(params.page) * (limit || PRODUCT_PER_PAGE) : 0
    );

  if (params?.sort) {
    const [sortType, rawSortBy] = params.sort.split(" ");
    const sortBy = rawSortBy === "price" ? "priceData.price" : rawSortBy;

    if (sortType === "asc" && sortBy) {
      productQuery = productQuery.ascending(sortBy);
    }
    if (sortType === "desc" && sortBy) {
      productQuery = productQuery.descending(sortBy);
    }
  }

  const res = await productQuery.find();

  return (
    <div className="mt-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
        {res.items.map((product: products.Product) => {
          const priceLabel = formatPrice(product.price?.price);
          const shortDesc = product.additionalInfoSections?.find(
            (section: any) => section.title === "shortDesc"
          )?.description;

          return (
            <article className="flex flex-col h-full group" key={product._id}>
              <Link
                href={"/" + product.slug}
                className="flex flex-col gap-3 flex-1"
              >
                <div className="relative w-full aspect-[4/5] rounded-xl overflow-hidden bg-surface-muted border border-border/60">
                  <Image
                    src={product.media?.mainMedia?.image?.url || "/product.png"}
                    alt={product.name || "Product"}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover z-10 transition-opacity duration-500 ease-[var(--ease-editorial)] group-hover:opacity-0"
                  />
                  {product.media?.items && (
                    <Image
                      src={product.media?.items[1]?.image?.url || "/product.png"}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover"
                    />
                  )}
                </div>
                <div className="flex items-start justify-between gap-3 pt-1">
                  <span className="text-sm font-medium text-ink group-hover:text-accent transition-colors duration-200">
                    {product.name}
                  </span>
                  {priceLabel && (
                    <span className="text-sm font-mono tabular-nums text-ink shrink-0">
                      {priceLabel}
                    </span>
                  )}
                </div>
                {shortDesc && (
                  <div
                    className="text-xs text-ink-muted leading-relaxed line-clamp-2"
                    dangerouslySetInnerHTML={{
                      __html: DOMPurify.sanitize(shortDesc),
                    }}
                  />
                )}
              </Link>
              <Link
                href={"/" + product.slug}
                className="mt-4 inline-flex items-center justify-center h-9 px-4 rounded-lg border border-border bg-surface-elevated text-xs font-medium text-ink hover:border-accent hover:bg-accent hover:text-white transition-colors duration-200 w-max"
              >
                View product
              </Link>
            </article>
          );
        })}
      </div>
      {params?.cat || params?.name ? (
        <Pagination
          currentPage={res.currentPage || 0}
          hasPrev={res.hasPrev()}
          hasNext={res.hasNext()}
        />
      ) : null}
    </div>
  );
};

export default ProductList;
