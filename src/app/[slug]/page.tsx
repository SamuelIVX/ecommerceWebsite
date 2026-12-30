/**
 * Product detail page keyed by URL slug — media gallery, pricing, variant
 * picker / add-to-cart, and additional-info sections from Wix. Forced dynamic
 * so CI does not prerender against live catalog.
 */
/* eslint-disable @typescript-eslint/no-explicit-any */
import Add from "@/components/Add";
import CustomizeProducts from "@/components/CustomizeProducts";
import ProductImages from "@/components/ProductImages";
import { formatPrice } from "@/lib/formatPrice";
import { wixClientServer } from "@/lib/wixClientServer";
import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

/**
 * Resolves a product by slug and renders detail chrome.
 * @param params - Route params promise/object containing `slug`.
 * @returns The product detail page, or triggers `notFound()` when no product matches.
 * @example
 * // Route: /[slug] e.g. /summer-tee
 * <SinglePage params={Promise.resolve({ slug: "summer-tee" })} />
 */
const SinglePage = async ({ params }: { params: any }) => {
  const { slug } = await params;

  const wixClient = await wixClientServer();
  const products = await wixClient.products
    .queryProducts()
    .eq("slug", slug)
    .find();

  if (!products.items[0]) {
    return notFound();
  }

  const product = products.items[0];
  const priceLabel = formatPrice(product.price?.price);
  const discountedLabel = formatPrice(product.price?.discountedPrice);
  const isDiscounted = product.price?.price !== product.price?.discountedPrice;

  return (
    <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 py-8 md:py-12">
      <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs text-ink-muted">
        <Link href="/" className="hover:text-ink transition-colors duration-200">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <Link
          href="/list?cat=all-products"
          className="hover:text-ink transition-colors duration-200"
        >
          Shop
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-ink-secondary">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-start">
        {/* IMAGE */}
        <div className="lg:sticky lg:top-24">
          <ProductImages
            items={product.media?.items}
            altText={product.name || ""}
          />
        </div>

        {/* DETAILS */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <h1 className="text-3xl md:text-4xl font-medium tracking-tight text-ink">
              {product.name}
            </h1>
            {isDiscounted ? (
              <div className="flex items-baseline gap-3 font-mono tabular-nums">
                <span className="text-2xl font-medium text-accent">
                  {discountedLabel}
                </span>
                <span className="text-base text-ink-muted line-through">
                  {priceLabel}
                </span>
              </div>
            ) : (
              <div className="text-2xl font-medium font-mono tabular-nums text-ink">
                {priceLabel}
              </div>
            )}
          </div>

          {product.description && (
            <p className="text-sm md:text-base text-ink-secondary leading-relaxed">
              {product.description}
            </p>
          )}

          <div className="border-t border-border" />

          {product.variants && product.productOptions ? (
            <CustomizeProducts
              productId={product._id!}
              variants={product.variants}
              productOptions={product.productOptions}
            />
          ) : (
            <Add
              productId={product._id || "default-product-id"}
              variantId="00000000-0000-0000-0000-000000000000"
              stockNumber={product.stock?.quantity || 0}
            />
          )}

          {product.additionalInfoSections &&
            product.additionalInfoSections.length > 0 && (
              <div className="border-t border-border pt-6 flex flex-col gap-5">
                {product.additionalInfoSections.map((section: any) => (
                  <div className="text-sm" key={section.title}>
                    <h2 className="font-medium text-ink mb-2">
                      {section.title}
                    </h2>
                    <p className="text-ink-secondary leading-relaxed">
                      {section.description}
                    </p>
                  </div>
                ))}
              </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default SinglePage;
