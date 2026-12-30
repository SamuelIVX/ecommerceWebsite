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

    fireEvent.change(screen.getByLabelText("Minimum price"), {
      target: { name: "min", value: "20" },
    });
    expect(replace).toHaveBeenLastCalledWith(
      "/list?cat=all-products&type=physical&min=20"
    );

    fireEvent.change(screen.getByLabelText("Product type"), {
      target: { name: "type", value: "" },
    });
    expect(replace).toHaveBeenLastCalledWith("/list?cat=all-products");

    fireEvent.change(screen.getByLabelText("Sort products"), {
      target: { name: "sort", value: "asc price" },
    });
    expect(replace).toHaveBeenLastCalledWith(
      "/list?cat=all-products&type=physical&sort=asc+price"
    );
  });
});
