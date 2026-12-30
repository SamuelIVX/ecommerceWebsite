/**
 * Category / search listing page — editorial collection banner, filter bar,
 * and ProductList for the collection resolved from `?cat=` (defaults to
 * all-products). Forced dynamic to avoid live Wix prerender in CI.
 */
/* eslint-disable @typescript-eslint/no-explicit-any */
import Filter from "@/components/Filter";
import ProductList from "@/components/ProductList";
import { wixClientServer } from "@/lib/wixClientServer";
import Image from "next/image";
import { Suspense } from "react";

export const dynamic = "force-dynamic";

const GridFallback = () => (
  <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
    {Array.from({ length: 8 }).map((_, i) => (
      <div key={i} className="flex flex-col gap-3">
        <div className="aspect-[4/5] rounded-xl bg-surface-muted" />
        <div className="h-4 w-2/3 rounded bg-surface-muted" />
        <div className="h-4 w-1/4 rounded bg-surface-muted" />
      </div>
    ))}
  </div>
);

/**
 * Category listing: banner, filters, and ProductList for `?cat=` (default all-products).
 * @param searchParams - Promise/object of list query params (`cat`, filters, etc.).
 * @returns The category listing page.
 * @example
 * // Route: /list?cat=all-products
 * <ListPage searchParams={Promise.resolve({ cat: "all-products" })} />
 */
const ListPage = async ({ searchParams }: { searchParams: any }) => {
  const params = await searchParams;
  const wixClient = await wixClientServer();
  const cat = await wixClient.collections.getCollectionBySlug(
    params.cat || "all-products"
  );
  const heading = cat?.collection?.name || "All products";

  return (
    <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 py-8 md:py-12">
      {/* EDITORIAL BANNER */}
      <div className="bg-surface border border-border rounded-2xl overflow-hidden grid grid-cols-1 sm:grid-cols-[1.4fr_0.6fr] min-h-[200px]">
        <div className="p-8 md:p-12 flex flex-col justify-center gap-3">
          <span className="text-xs font-mono text-accent">Collection</span>
          <h1 className="text-3xl md:text-4xl font-medium tracking-tight text-ink">
            {heading}
          </h1>
          <p className="text-sm md:text-base text-ink-secondary max-w-md">
            Filter by product type, price range, or sort order to find the right piece.
          </p>
        </div>
        <div className="hidden sm:block relative bg-surface-muted">
          <Image
            src="/woman.png"
            alt=""
            fill
            sizes="30vw"
            className="object-contain object-bottom"
          />
        </div>
      </div>

      {/* FILTER */}
      <Filter />

      {/* PRODUCTS */}
      <Suspense fallback={<GridFallback />}>
        <ProductList
          categoryId={
            cat.collection?._id || "00000000-000000-000000-000000000001"
          }
          searchParams={searchParams}
        />
      </Suspense>
    </div>
  );
};

export default ListPage;
