"use client";

/**
 * Product name search form — pushes URL-encoded `/list?name=<query>` on submit.
 */
import { useRouter } from "next/navigation";
import { SearchIcon } from "./Icons";

/**
 * Desktop navbar search — pushes `/list?name=<query>` on submit.
 * @returns The search form control.
 * @example
 * // Used in Navbar on md+ breakpoints
 * <SearchBar />
 */
const SearchBar = () => {
  const router = useRouter();

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = String(formData.get("name") || "").trim();

    if (name) {
      router.push(`/list?name=${encodeURIComponent(name)}`);
    }
  };

  return (
    <form
      role="search"
      className="flex items-center gap-2 h-9 px-3 rounded-lg bg-surface border border-border focus-within:border-accent transition-colors duration-200 flex-1 max-w-xs"
      onSubmit={handleSearch}
    >
      <SearchIcon className="w-4 h-4 text-ink-muted shrink-0" />
      <input
        type="search"
        name="name"
        aria-label="Search products"
        placeholder="Search"
        className="w-full bg-transparent text-sm text-ink placeholder:text-ink-muted outline-none"
      />
    </form>
  );
};

export default SearchBar;
