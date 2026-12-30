/**
 * Behavior tests for SearchBar — encodes query terms and ignores empty submits.
 */
import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import SearchBar from "./SearchBar";

const push = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
}));

describe("SearchBar", () => {
  beforeEach(() => {
    push.mockClear();
  });

  it("pushes URL-encoded query on non-empty submit", () => {
    render(<SearchBar />);
    const input = screen.getByLabelText("Search products");
    fireEvent.change(input, { target: { value: "  linen shirt & cap  " } });
    fireEvent.submit(screen.getByRole("search"));

    expect(push).toHaveBeenCalledWith(
      "/list?name=linen%20shirt%20%26%20cap"
    );
  });

  it("does not navigate when query is empty or whitespace", () => {
    render(<SearchBar />);
    const input = screen.getByLabelText("Search products");
    fireEvent.change(input, { target: { value: "   " } });
    fireEvent.submit(screen.getByRole("search"));

    expect(push).not.toHaveBeenCalled();
  });
});
