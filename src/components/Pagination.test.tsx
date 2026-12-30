/**
 * Behavior tests for Pagination — page navigation, labels, and disabled states.
 */
import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import Pagination from "./Pagination";

const replace = vi.fn();

vi.mock("next/navigation", () => ({
  usePathname: () => "/list",
  useSearchParams: () => new URLSearchParams("cat=all-products"),
  useRouter: () => ({ replace }),
}));

describe("Pagination", () => {
  beforeEach(() => {
    replace.mockClear();
  });

  it("navigates to previous and next pages and shows 1-based page label", () => {
    render(<Pagination currentPage={1} hasPrev={true} hasNext={true} />);

    expect(screen.getByText("Page 2")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Previous" }));
    expect(replace).toHaveBeenLastCalledWith("/list?cat=all-products&page=0");

    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(replace).toHaveBeenLastCalledWith("/list?cat=all-products&page=2");
  });

  it("disables buttons when hasPrev or hasNext is false", () => {
    render(<Pagination currentPage={0} hasPrev={false} hasNext={false} />);
    expect(screen.getByRole("button", { name: "Previous" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Next" })).toBeDisabled();
  });
});
