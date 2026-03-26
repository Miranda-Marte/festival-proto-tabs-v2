"use client";

import {
  Children,
  isValidElement,
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import styles from "./plan.module.css";

/** Móvil: carrusel horizontal solo en vista «All»; con un grupo filtrado, lista vertical. */
export type MobileGroupLayout = "all" | "filtered";

interface GroupCarouselProps {
  children: ReactNode;
  itemCount: number;
  ariaLabel?: string;
  mobileGroupLayout?: MobileGroupLayout;
}

const MOBILE_MAX_PX = 900;

function usePlanMobileLayout() {
  const [narrow, setNarrow] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${MOBILE_MAX_PX}px)`);
    const fn = () => setNarrow(mq.matches);
    fn();
    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", fn);
      return () => mq.removeEventListener("change", fn);
    }
    mq.addListener(fn);
    return () => mq.removeListener(fn);
  }, []);

  return narrow;
}

export function GroupCarousel({
  children,
  itemCount,
  ariaLabel,
  mobileGroupLayout = "all",
}: GroupCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScroll, setCanScroll] = useState(false);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const isMobile = usePlanMobileLayout();

  const mobileFiltered = isMobile && mobileGroupLayout === "filtered";

  /*
   * Móvil + vista «All»: carrusel horizontal desde 2 ítems (1 = bloque único).
   * Móvil + grupo filtrado: siempre lista vertical.
   * Desktop: sin cambios — 3+ horizontal; 2 = grid; 1 = bloque único.
   */
  const useVerticalStackMobile = mobileFiltered && itemCount >= 1;

  const many = useVerticalStackMobile
    ? false
    : isMobile
      ? mobileGroupLayout === "all" && itemCount > 1
      : itemCount >= 3;

  const getScrollStep = useCallback(() => {
    const el = scrollRef.current;
    if (!el?.firstElementChild) return Math.max(240, el?.clientWidth ? el.clientWidth * 0.45 : 280);
    const slide = el.firstElementChild as HTMLElement;
    const gap =
      parseFloat(getComputedStyle(el).columnGap || "0") ||
      parseFloat(getComputedStyle(el).gap || "12") ||
      12;
    return slide.offsetWidth + gap;
  }, []);

  const updateScrollState = useCallback(() => {
    const el = scrollRef.current;
    if (!el || !many) {
      setCanScroll(false);
      setAtStart(true);
      setAtEnd(true);
      return;
    }
    const { scrollLeft, scrollWidth, clientWidth } = el;
    const overflow = scrollWidth > clientWidth + 2;
    setCanScroll(overflow);
    setAtStart(scrollLeft <= 4);
    setAtEnd(scrollLeft + clientWidth >= scrollWidth - 4);
  }, [many]);

  useEffect(() => {
    updateScrollState();
  }, [itemCount, children, updateScrollState]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el || !many) return;
    updateScrollState();
    el.addEventListener("scroll", updateScrollState, { passive: true });
    const ro = new ResizeObserver(updateScrollState);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", updateScrollState);
      ro.disconnect();
    };
  }, [many, updateScrollState]);

  const scrollNext = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: getScrollStep(), behavior: "smooth" });
  }, [getScrollStep]);

  const scrollPrev = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: -getScrollStep(), behavior: "smooth" });
  }, [getScrollStep]);

  const onKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!many || !canScroll) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        scrollNext();
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        scrollPrev();
      }
    },
    [many, canScroll, scrollNext, scrollPrev],
  );

  let trackClass: string;
  let slideWrapClass: string;

  if (useVerticalStackMobile) {
    trackClass = styles.groupCarouselStack;
    slideWrapClass = styles.carouselSlideStack;
  } else if (many) {
    trackClass = styles.groupCarouselMany;
    slideWrapClass = styles.carouselSlideMany;
  } else if (!isMobile && itemCount === 2) {
    trackClass = styles.groupCarouselTwo;
    slideWrapClass = styles.carouselSlidePair;
  } else {
    trackClass = styles.groupCarouselSingle;
    slideWrapClass = styles.carouselSlidePair;
  }

  const slides = Children.map(children, (child, index) => {
    if (!isValidElement(child)) return null;
    return (
      <div
        key={child.key ?? `slide-${index}`}
        className={slideWrapClass}
      >
        <div className={styles.carouselSlideInner}>{child}</div>
      </div>
    );
  });

  const label = ariaLabel ?? "Entity options";

  const outerScrollable = many && canScroll;

  return (
    <div
      className={styles.groupCarouselOuter}
      data-scrollable={outerScrollable ? "true" : undefined}
      data-at-start={outerScrollable ? String(atStart) : undefined}
      data-at-end={outerScrollable ? String(atEnd) : undefined}
      data-layout={useVerticalStackMobile ? "stack" : many ? "carousel" : undefined}
    >
      {many && canScroll ? (
        <>
          {!atStart ? (
            <button
              type="button"
              className={`${styles.carouselNavBtn} ${styles.carouselNavPrev}`}
              aria-label="Previous cards"
              onClick={scrollPrev}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
          ) : null}
          <button
            type="button"
            className={`${styles.carouselNavBtn} ${styles.carouselNavNext}`}
            aria-label="Next cards"
            disabled={atEnd}
            onClick={scrollNext}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </>
      ) : null}
      <div
        ref={many ? scrollRef : undefined}
        className={trackClass}
        role="region"
        aria-label={label}
        aria-roledescription="carousel"
        tabIndex={many && canScroll ? 0 : undefined}
        onKeyDown={many && canScroll ? onKeyDown : undefined}
      >
        {slides}
      </div>
    </div>
  );
}
