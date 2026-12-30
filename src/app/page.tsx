/**
 * Storefront home page — editorial split hero, featured products, category
 * strip, and newest arrivals. Forced dynamic so CI builds do not prerender
 * against live Wix (FEATURED_PRODUCTS_CATEGORY_ID must be set in env).
 */
import CategoryList from "@/components/CategoryList";
import ProductList from "@/components/ProductList";
import Slider from "@/components/Slider";
import { ArrowRightIcon } from "@/components/Icons";
import Link from "next/link";
import { Suspense } from "react";

export const dynamic = "force-dynamic";

const ProductGridFallback = () => (
  <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
    {Array.from({ length: 4 }).map((_, i) => (
      <div key={i} className="flex flex-col gap-3">
        <div className="aspect-[4/5] rounded-xl bg-surface-muted" />
        <div className="h-4 w-2/3 rounded bg-surface-muted" />
        <div className="h-4 w-1/4 rounded bg-surface-muted" />
      </div>
    ))}
  </div>
);

/**
 * Renders the home layout with Suspense skeletons around Wix-backed sections.
 * @returns The home page React tree.
 * @example
 * // Route `/` — uses FEATURED_PRODUCTS_CATEGORY_ID for product rows
 * <HomePage />
 */
const HomePage = async () => {
  return (
    <div>
      <Slider />

      <section
        id="featured"
        className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 py-16 md:py-24"
      >
        <div className="flex items-end justify-between gap-4 border-b border-border pb-4">
          <h2 className="text-2xl md:text-3xl font-medium tracking-tight text-ink">
            Featured
          </h2>
          <Link
            href="/list?cat=all-products"
            className="inline-flex items-center gap-1.5 text-sm text-ink-secondary hover:text-accent transition-colors duration-200 whitespace-nowrap"
          >
            <span>View all</span>
            <ArrowRightIcon className="w-4 h-4" />
          </Link>
        </div>
        <Suspense fallback={<ProductGridFallback />}>
          <ProductList
            categoryId={process.env.FEATURED_PRODUCTS_CATEGORY_ID!}
            limit={4}
          />
        </Suspense>
      </section>

      <section
        id="categories"
        className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 py-12 md:py-16"
      >
        <div className="flex items-end justify-between gap-4 border-b border-border pb-4 mb-8">
          <h2 className="text-2xl md:text-3xl font-medium tracking-tight text-ink">
            Collections
          </h2>
          <Link
            href="/list?cat=all-products"
            className="inline-flex items-center gap-1.5 text-sm text-ink-secondary hover:text-accent transition-colors duration-200 whitespace-nowrap"
          >
            <span>All collections</span>
            <ArrowRightIcon className="w-4 h-4" />
          </Link>
        </div>
        <Suspense fallback={<ProductGridFallback />}>
          <CategoryList />
        </Suspense>
      </section>

      <section
        id="new-arrivals"
        className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 py-16 md:py-24"
      >
        <div className="flex items-end justify-between gap-4 border-b border-border pb-4">
          <h2 className="text-2xl md:text-3xl font-medium tracking-tight text-ink">
            New arrivals
          </h2>
          <Link
            href="/list?sort=desc+lastUpdated"
            className="inline-flex items-center gap-1.5 text-sm text-ink-secondary hover:text-accent transition-colors duration-200 whitespace-nowrap"
          >
            <span>Shop latest</span>
            <ArrowRightIcon className="w-4 h-4" />
          </Link>
        </div>
        <Suspense fallback={<ProductGridFallback />}>
          <ProductList
            categoryId={process.env.FEATURED_PRODUCTS_CATEGORY_ID!}
            limit={4}
            searchParams={{ sort: "desc lastUpdated" }}
          />
        </Suspense>
      </section>
    </div>
  );
};

export default HomePage;
