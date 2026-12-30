/**
 * Horizontal scroll of Wix collections linking to `/list?cat=<slug>`.
 */
import { wixClientServer } from "@/lib/wixClientServer";
import Image from "next/image";
import Link from "next/link";

/**
 * Fetches all collections and renders uniform 4:5 category cards.
 * @returns Category carousel for the home page.
 * @example
 * <Suspense fallback="loading">
 *   <CategoryList />
 * </Suspense>
 */
const CategoryList = async () => {
  const wixClient = await wixClientServer();
  const cats = await wixClient.collections.queryCollections().find();

  return (
    <div className="overflow-x-auto scrollbar-hide -mx-2 px-2">
      <div className="flex gap-6">
        {cats.items.map((item) => (
          <Link
            href={`/list?cat=${item.slug}`}
            className="group flex-shrink-0 w-[72%] sm:w-[42%] lg:w-[23%]"
            key={item._id}
          >
            <div className="relative bg-surface-muted w-full aspect-[4/5] rounded-xl overflow-hidden border border-border/60">
              <Image
                src={item.media?.mainMedia?.image?.url || "/category.png"}
                alt={item.name || "Collection"}
                fill
                sizes="(max-width: 640px) 72vw, (max-width: 1024px) 42vw, 23vw"
                className="object-cover transition-transform duration-500 ease-[var(--ease-editorial)] group-hover:scale-[1.03]"
              />
            </div>
            <h3 className="mt-4 text-base font-medium text-ink group-hover:text-accent transition-colors duration-200">
              {item.name}
            </h3>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default CategoryList;
