"use client";

/**
 * Product media gallery — large selected image plus clickable thumbnails.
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
const ProductImages = ({ items }: { items: any }) => {
  const [index, setIndex] = useState(0);
  const mediaItems = Array.isArray(items) ? items : [];
  const activeUrl = mediaItems[index]?.image?.url || "/product.png";

  return (
    <div className="">
      <div className="h-[500px] relative">
        <Image
          src={activeUrl}
          alt=""
          fill
          sizes="50vw"
          className="object-cover rounded-md"
        />
      </div>
      {mediaItems.length > 0 && (
        <div className="flex justify-between gap-4 mt-8">
          {mediaItems.map((item: any, i: number) => (
            <div
              className="w-1/4 h-32 relative gap-4 mt-8 cursor-pointer"
              key={item._id ?? i}
              onClick={() => setIndex(i)}
            >
              <Image
                src={item.image?.url || "/product.png"}
                alt=""
                fill
                sizes="30vw"
                className="object-cover rounded-md"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductImages;
