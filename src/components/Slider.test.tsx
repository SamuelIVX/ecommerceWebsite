/**
 * Behavior tests for Slider — navigation controls, tab selection, hover pause,
 * and 6s auto-advance wrapping.
 */
import { afterEach, describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import Slider from "./Slider";

vi.mock("next/image", () => ({
  default: (props: React.ImgHTMLAttributes<HTMLImageElement> & { priority?: boolean; fill?: boolean }) => {
    const { priority, fill: _fill, ...rest } = props;
    void _fill;
    // eslint-disable-next-line @next/next/no-img-element -- test mock for next/image
    return <img {...rest} alt={rest.alt ?? ""} data-priority={String(Boolean(priority))} />;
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
    const { container } = render(<Slider />);
    expect(screen.getByText("01 / 03")).toBeInTheDocument();
    expect(screen.getByText("Summer edit")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Lightweight staples built for warm days" })
    ).toBeInTheDocument();
    expect(
      screen.getByText("Breathable cotton, relaxed cuts, and everyday essentials.")
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Shop collection" })).toHaveAttribute(
      "href",
      "/list?cat=all-products"
    );
    expect(screen.getByRole("link", { name: "View all" })).toHaveAttribute(
      "href",
      "/list?cat=all-products"
    );

    const imgs = container.querySelectorAll("img");
    expect(imgs).toHaveLength(3);
    expect(imgs[0]).toHaveAttribute("data-priority", "true");
    expect(imgs[1]).toHaveAttribute("data-priority", "false");
    expect(imgs[2]).toHaveAttribute("data-priority", "false");
    expect(imgs[0].parentElement).toHaveAttribute("aria-hidden", "false");
    expect(imgs[0].parentElement).toHaveClass("opacity-100");
    expect(imgs[1].parentElement).toHaveAttribute("aria-hidden", "true");
    expect(imgs[1].parentElement).toHaveClass("opacity-0", "pointer-events-none");
    expect(imgs[0]).toHaveAttribute(
      "src",
      "https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=1200"
    );
    expect(imgs[1]).toHaveAttribute(
      "src",
      "https://images.pexels.com/photos/1021693/pexels-photo-1021693.jpeg?auto=compress&cs=tinysrgb&w=1200"
    );
    expect(imgs[2]).toHaveAttribute(
      "src",
      "https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=1200"
    );

    const tabs = screen.getAllByRole("tab");
    expect(tabs[0]).toHaveClass("w-8", "bg-[#4ade9b]");
    expect(tabs[1]).toHaveClass("w-2", "bg-white/30", "hover:bg-white/60");

    fireEvent.click(screen.getByRole("button", { name: "Next slide" }));
    expect(screen.getByText("02 / 03")).toBeInTheDocument();
    expect(screen.getByText("Cold-weather edit")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Structured layers in deep neutral tones" })
    ).toBeInTheDocument();
    expect(
      screen.getByText("Heavyweight knits and outerwear made for repeat wear.")
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Explore arrivals" })).toHaveAttribute(
      "href",
      "/list?sort=desc+lastUpdated"
    );
    expect(imgs[0].parentElement).toHaveAttribute("aria-hidden", "true");
    expect(imgs[1].parentElement).toHaveAttribute("aria-hidden", "false");
    expect(imgs[1].parentElement).toHaveClass("opacity-100");

    fireEvent.click(screen.getByRole("button", { name: "Next slide" }));
    expect(screen.getByText("03 / 03")).toBeInTheDocument();
    expect(screen.getByText("Transitional edit")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Easy silhouettes between seasons" })
    ).toBeInTheDocument();
    expect(
      screen.getByText("Clean tailoring and versatile pieces that pair effortlessly.")
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Browse catalog" })).toHaveAttribute(
      "href",
      "/list?cat=all-products"
    );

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
    expect(slide2Tab).toHaveClass("w-8", "bg-[#4ade9b]");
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
