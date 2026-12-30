/**
 * Smoke tests for Icons — verifies every exported SVG renders aria-hidden and accepts className.
 */
import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import {
  ArrowRightIcon,
  BagIcon,
  BellIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  MenuIcon,
  MinusIcon,
  PlusIcon,
  SearchIcon,
  UserIcon,
} from "./Icons";

const icons = [
  ["SearchIcon", SearchIcon],
  ["UserIcon", UserIcon],
  ["BellIcon", BellIcon],
  ["BagIcon", BagIcon],
  ["MenuIcon", MenuIcon],
  ["CloseIcon", CloseIcon],
  ["ChevronLeftIcon", ChevronLeftIcon],
  ["ChevronRightIcon", ChevronRightIcon],
  ["ArrowRightIcon", ArrowRightIcon],
  ["MinusIcon", MinusIcon],
  ["PlusIcon", PlusIcon],
] as const;

describe("Icons", () => {
  it.each(icons)("%s renders an aria-hidden svg with custom className", (_name, Icon) => {
    const { container } = render(<Icon className="w-4 h-4" />);
    const svg = container.querySelector("svg");
    expect(svg).toBeInTheDocument();
    expect(svg).toHaveAttribute("aria-hidden", "true");
    expect(svg).toHaveClass("w-4", "h-4");
  });
});
