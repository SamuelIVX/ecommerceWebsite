"use client";

/**
 * Product media gallery — large 4:5 selected image plus clickable thumbnail buttons.
 */
/* eslint-disable @typescript-eslint/no-explicit-any */
import Image from "next/image";
import { useState } from "react";

/**
 * Large selected image with thumbnail strip for product media.
 * @param items - Wix media items (`image.url`, `_id`) for the product.
 * @returns Gallery UI for the selected media index.
 * @example
 * <ProductImages items={product.media?.items} />
 */
const ProductImages = ({
  items,
  altText = "",
}: {
  items: any;
  altText?: string;
}) => {
  const [index, setIndex] = useState(0);
  const mediaItems = Array.isArray(items) ? items : [];
  const activeUrl = mediaItems[index]?.image?.url || "/product.png";

  return (
    <div className="flex flex-col gap-4">
      <div className="aspect-[4/5] relative rounded-2xl overflow-hidden bg-surface-muted border border-border/70">
        <Image
          src={activeUrl}
          alt={altText}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
      </div>
      {mediaItems.length > 0 && (
        <div className="grid grid-cols-4 gap-3">
          {mediaItems.map((item: any, i: number) => (
            <button
              type="button"
              key={item._id ?? i}
              onClick={() => setIndex(i)}
              aria-label={`View image ${i + 1}`}
              aria-pressed={index === i}
              className={`aspect-square relative rounded-xl overflow-hidden bg-surface-muted border transition-[border-color,opacity] duration-200 cursor-pointer ${
                index === i
                  ? "border-accent ring-1 ring-accent opacity-100"
                  : "border-border opacity-75 hover:opacity-100"
              }`}
            >
              <Image
                src={item.image?.url || "/product.png"}
                alt=""
                fill
                sizes="15vw"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductImages;
