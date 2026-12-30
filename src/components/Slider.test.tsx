/**
 * Behavior tests for Slider — navigation controls, tab selection, hover pause,
 * and 6s auto-advance wrapping.
 */
import { afterEach, describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import Slider from "./Slider";

vi.mock("next/image", () => ({
  default: (props: React.ImgHTMLAttributes<HTMLImageElement> & { priority?: boolean }) => {
    const { priority: _priority, ...rest } = props;
    void _priority;
    // eslint-disable-next-line @next/next/no-img-element -- test mock for next/image
    return <img {...rest} alt={rest.alt ?? ""} />;
  },
}));

vi.mock("next/link", () => ({
  default: ({
    href,
    children,
    ...props
  }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

describe("Slider", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("renders the first slide with 01 / 03 index and navigates with prev/next buttons", () => {
    render(<Slider />);
    expect(screen.getByText("01 / 03")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Lightweight staples built for warm days" })
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Next slide" }));
    expect(screen.getByText("02 / 03")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Next slide" }));
    expect(screen.getByText("03 / 03")).toBeInTheDocument();

    // Wrap forward
    fireEvent.click(screen.getByRole("button", { name: "Next slide" }));
    expect(screen.getByText("01 / 03")).toBeInTheDocument();

    // Wrap backward
    fireEvent.click(screen.getByRole("button", { name: "Previous slide" }));
    expect(screen.getByText("03 / 03")).toBeInTheDocument();

    // Direct tab selection
    const slide2Tab = screen.getByRole("tab", { name: /Show slide 2/ });
    fireEvent.click(slide2Tab);
    expect(screen.getByText("02 / 03")).toBeInTheDocument();
    expect(slide2Tab).toHaveAttribute("aria-selected", "true");
  });

  it("auto-advances every 4 seconds and pauses while hovered", () => {
    vi.useFakeTimers();
    render(<Slider />);
    const section = screen.getByRole("region", { name: "Featured collections" });

    act(() => {
      vi.advanceTimersByTime(4000);
    });
    expect(screen.getByText("02 / 03")).toBeInTheDocument();

    // Pause on hover
    fireEvent.mouseEnter(section);
    act(() => {
      vi.advanceTimersByTime(8000);
    });
    expect(screen.getByText("02 / 03")).toBeInTheDocument();

    // Resume on leave
    fireEvent.mouseLeave(section);
    act(() => {
      vi.advanceTimersByTime(4000);
    });
    expect(screen.getByText("03 / 03")).toBeInTheDocument();

    // Wrap via interval
    act(() => {
      vi.advanceTimersByTime(4000);
    });
    expect(screen.getByText("01 / 03")).toBeInTheDocument();
  });
});
