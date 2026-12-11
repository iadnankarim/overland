"use client";

// Phone carousel for card grids: on screens up to 700px the grid becomes a swipeable row (CSS scroll-snap)
// with page dots under it; on larger screens it is left alone and keeps its normal grid layout.
//
//   <Swipe className="cat-grid" bleed width="46%"> ...cards... </Swipe>
//
// - `as`:    element to render (div, ul, ol, section).
// - `bleed`: the row runs edge to edge inside a section that has 24px side padding.
// - `width`: how wide each card is on a phone (a bit under 100% so the next card peeks in).
// Use <SwipeDots target={ref} /> directly when the scroller already has its own ref.
// Styles: .swipe, .swipe-bleed, .swipe-dots in globals.css.
import { createElement, useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from "react";

export function SwipeDots({ target, label = "Slide" }: { target: RefObject<HTMLElement | null>; label?: string }) {
  const [pages, setPages] = useState(1);
  const [active, setActive] = useState(0);

  const measure = useCallback(() => {
    const el = target.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    if (max <= 4) {
      setPages(1);
      setActive(0);
      return;
    }
    const count = Math.max(2, Math.ceil(el.scrollWidth / el.clientWidth));
    setPages(count);
    setActive(Math.min(count - 1, Math.max(0, Math.round((el.scrollLeft / max) * (count - 1)))));
  }, [target]);

  useEffect(() => {
    const el = target.current;
    if (!el) return undefined;
    measure();
    el.addEventListener("scroll", measure, { passive: true });
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      el.removeEventListener("scroll", measure);
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [target, measure]);

  if (pages < 2) return null;

  const go = (i: number) => {
    const el = target.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    el.scrollTo({ left: (i / (pages - 1)) * max, behavior: "smooth" });
  };

  return (
    <div className="swipe-dots">
      {Array.from({ length: pages }, (_, i) => (
        <button
          key={i}
          type="button"
          className={i === active ? "swipe-dot is-on" : "swipe-dot"}
          aria-label={`${label} ${i + 1} of ${pages}`}
          aria-current={i === active ? "true" : undefined}
          onClick={() => go(i)}
        />
      ))}
    </div>
  );
}

type SwipeProps = {
  as?: "div" | "ul" | "ol" | "section";
  className?: string;
  bleed?: boolean;
  width?: string;
  label?: string;
  children: ReactNode;
} & Record<string, unknown>;

export default function Swipe({ as = "div", className = "", bleed = false, width, label, children, ...rest }: SwipeProps) {
  const ref = useRef<HTMLElement | null>(null);
  const style = width ? ({ "--swipe-w": width } as CSSProperties) : undefined;
  return (
    <>
      {createElement(
        as,
        { ...rest, ref, className: `${className} swipe${bleed ? " swipe-bleed" : ""}`.trim(), style },
        children,
      )}
      <SwipeDots target={ref} label={label} />
    </>
  );
}
