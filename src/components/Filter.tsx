"use client";

/**
 * List-page filter controls — writes type/min/max/sort into the URL search
 * params via `router.replace`.
 */
import { usePathname, useSearchParams, useRouter } from "next/navigation";

/**
 * Client filter bar for `/list` — updates type/min/max/sort query params.
 * @returns The filter form controls.
 * @example
 * // Mounted on /list above ProductList
 * <Filter />
 */
const Filter = () => {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { replace } = useRouter();

  const handleFilterChange = (
    e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>
  ) => {
    const { name, value } = e.target;
    const params = new URLSearchParams(searchParams);
    if (value) {
      params.set(name, value);
    } else {
      params.delete(name);
    }
    replace(`${pathname}?${params.toString()}`);
  };

  return (
    <div className="mt-8 pb-6 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <select
          name="type"
          aria-label="Product type"
          className="h-9 px-3 rounded-lg border border-border bg-canvas text-xs font-medium text-ink focus:border-accent outline-none cursor-pointer"
          onChange={handleFilterChange}
          defaultValue={searchParams.get("type") || ""}
        >
          <option value="">All types</option>
          <option value="physical">Physical</option>
          <option value="digital">Digital</option>
        </select>
        <input
          type="number"
          name="min"
          min="0"
          aria-label="Minimum price"
          placeholder="Min price"
          className="h-9 px-3 w-28 rounded-lg border border-border bg-surface text-xs text-ink placeholder:text-ink-muted focus:border-accent focus:bg-canvas outline-none font-mono tabular-nums"
          onChange={handleFilterChange}
          defaultValue={searchParams.get("min") || ""}
        />
        <input
          type="number"
          name="max"
          min="0"
          aria-label="Maximum price"
          placeholder="Max price"
          className="h-9 px-3 w-28 rounded-lg border border-border bg-surface text-xs text-ink placeholder:text-ink-muted focus:border-accent focus:bg-canvas outline-none font-mono tabular-nums"
          onChange={handleFilterChange}
          defaultValue={searchParams.get("max") || ""}
        />
      </div>
      <div>
        <select
          name="sort"
          aria-label="Sort products"
          className="h-9 px-3 rounded-lg border border-border bg-canvas text-xs font-medium text-ink focus:border-accent outline-none cursor-pointer"
          onChange={handleFilterChange}
          defaultValue={searchParams.get("sort") || ""}
        >
          <option value="">Sort by</option>
          <option value="asc price">Price: low to high</option>
          <option value="desc price">Price: high to low</option>
          <option value="desc lastUpdated">Newest</option>
          <option value="asc lastUpdated">Oldest</option>
        </select>
      </div>
    </div>
  );
};

export default Filter;
