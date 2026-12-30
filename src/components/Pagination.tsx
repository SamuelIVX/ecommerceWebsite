"use client";

/**
 * Prev/next controls that update the `page` query param on the current path.
 */
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ChevronLeftIcon, ChevronRightIcon } from "./Icons";

/**
 * Prev/next buttons that rewrite the `page` search param on the current path.
 * @param currentPage - Zero-based page index from the Wix query result.
 * @param hasPrev - Whether a previous page exists.
 * @param hasNext - Whether a next page exists.
 * @returns Previous/Next controls for the product list.
 * @example
 * <Pagination currentPage={0} hasPrev={false} hasNext={true} />
 */
const Pagination = ({
  currentPage,
  hasPrev,
  hasNext,
}: {
  currentPage: number;
  hasPrev: boolean;
  hasNext: boolean;
}) => {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { replace } = useRouter();

  const createPageUrl = (pageNumber: number) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", pageNumber.toString());
    replace(`${pathname}?${params.toString()}`);
  };

  return (
    <nav
      aria-label="Pagination"
      className="mt-12 pt-6 border-t border-border flex items-center justify-between w-full"
    >
      <button
        type="button"
        className="inline-flex items-center gap-1.5 h-9 px-4 rounded-lg border border-border bg-canvas text-xs font-medium text-ink hover:border-accent hover:text-accent transition-colors duration-200 cursor-pointer disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-border disabled:hover:text-ink"
        disabled={!hasPrev}
        onClick={() => createPageUrl(currentPage - 1)}
      >
        <ChevronLeftIcon className="w-4 h-4" />
        <span>Previous</span>
      </button>
      <span className="text-xs font-mono tabular-nums text-ink-muted">
        Page {currentPage + 1}
      </span>
      <button
        type="button"
        className="inline-flex items-center gap-1.5 h-9 px-4 rounded-lg border border-border bg-canvas text-xs font-medium text-ink hover:border-accent hover:text-accent transition-colors duration-200 cursor-pointer disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-border disabled:hover:text-ink"
        disabled={!hasNext}
        onClick={() => createPageUrl(currentPage + 1)}
      >
        <span>Next</span>
        <ChevronRightIcon className="w-4 h-4" />
      </button>
    </nav>
  );
};

export default Pagination;
