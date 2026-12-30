/**
 * Behavior tests for Filter — URL query param updates and clearing empty values.
 */
import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import Filter from "./Filter";

const replace = vi.fn();

vi.mock("next/navigation", () => ({
  usePathname: () => "/list",
  useSearchParams: () => new URLSearchParams("cat=all-products&type=physical"),
  useRouter: () => ({ replace }),
}));

describe("Filter", () => {
  beforeEach(() => {
    replace.mockClear();
  });

  it("sets selected filter params and deletes cleared ones", () => {
    render(<Filter />);

    const typeSelect = screen.getByLabelText("Product type") as HTMLSelectElement;
    const minInput = screen.getByLabelText("Minimum price") as HTMLInputElement;
    const maxInput = screen.getByLabelText("Maximum price") as HTMLInputElement;
    const sortSelect = screen.getByLabelText("Sort products") as HTMLSelectElement;

    expect(typeSelect).toHaveValue("physical");
    expect(minInput).toHaveValue(null);
    expect(maxInput).toHaveValue(null);
    expect(sortSelect).toHaveValue("");

    expect(Array.from(typeSelect.options).map((o) => [o.value, o.textContent])).toEqual([
      ["", "All types"],
      ["physical", "Physical"],
      ["digital", "Digital"],
    ]);
    expect(Array.from(sortSelect.options).map((o) => [o.value, o.textContent])).toEqual([
      ["", "Sort by"],
      ["asc price", "Price: low to high"],
      ["desc price", "Price: high to low"],
      ["desc lastUpdated", "Newest"],
      ["asc lastUpdated", "Oldest"],
    ]);

    expect(minInput).toHaveAttribute("type", "number");
    expect(minInput).toHaveAttribute("min", "0");
    expect(minInput).toHaveAttribute("placeholder", "Min price");
    expect(maxInput).toHaveAttribute("type", "number");
    expect(maxInput).toHaveAttribute("min", "0");
    expect(maxInput).toHaveAttribute("placeholder", "Max price");

    fireEvent.change(minInput, { target: { name: "min", value: "20" } });
    expect(replace).toHaveBeenLastCalledWith(
      "/list?cat=all-products&type=physical&min=20"
    );

    fireEvent.change(maxInput, { target: { name: "max", value: "80" } });
    expect(replace).toHaveBeenLastCalledWith(
      "/list?cat=all-products&type=physical&max=80"
    );

    fireEvent.change(typeSelect, { target: { name: "type", value: "" } });
    expect(replace).toHaveBeenLastCalledWith("/list?cat=all-products");

    fireEvent.change(sortSelect, { target: { name: "sort", value: "asc price" } });
    expect(replace).toHaveBeenLastCalledWith(
      "/list?cat=all-products&type=physical&sort=asc+price"
    );
  });
});
