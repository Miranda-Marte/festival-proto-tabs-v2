"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./plan.module.css";

type Variant = "hero" | "room";

/**
 * Horizontal swipe + prev/next arrows (no fullscreen / nested modal).
 */
export function HotelImageStrip({
  images,
  title,
  variant,
}: {
  images: string[];
  title: string;
  variant: Variant;
}) {
  const stripRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const multi = images.length > 1;

  useEffect(() => {
    setIndex(0);
    const el = stripRef.current;
    if (el) el.scrollLeft = 0;
  }, [images]);

  const updateFromScroll = useCallback(() => {
    const el = stripRef.current;
    if (!el || !multi) return;
    const w = el.clientWidth;
    if (w <= 0) return;
    const idx = Math.round(el.scrollLeft / w);
    setIndex(Math.min(Math.max(0, idx), images.length - 1));
  }, [images.length, multi]);

  const scrollTo = useCallback(
    (i: number) => {
      const el = stripRef.current;
      if (!el || !multi) return;
      const w = el.clientWidth;
      el.scrollTo({ left: i * w, behavior: "smooth" });
      setIndex(i);
    },
    [multi],
  );

  const wrapClass =
    variant === "hero"
      ? styles.hotelStripWrapHero
      : styles.hotelStripWrapRoom;

  const stripClass =
    variant === "hero" ? styles.hotelStripHero : styles.hotelStripRoom;

  const slideClass =
    variant === "hero" ? styles.hotelStripSlideHero : styles.hotelStripSlideRoom;

  if (images.length === 0) return null;

  return (
    <div className={wrapClass}>
      <div
        ref={stripRef}
        className={stripClass}
        role="region"
        aria-label={`${title} — photos`}
        tabIndex={0}
        onScroll={updateFromScroll}
      >
        {images.map((src, i) => (
          <div key={`${src}-${i}`} className={slideClass}>
            <Image
              src={src}
              alt=""
              fill
              className={styles.hotelStripImg}
              sizes={
                variant === "hero"
                  ? "(max-width: 900px) 96vw, 900px"
                  : "(max-width: 900px) 100vw, min(640px, 90vw)"
              }
              priority={variant === "hero" && i === 0}
              draggable={false}
            />
          </div>
        ))}
      </div>
      {multi ? (
        <>
          <button
            type="button"
            className={`${styles.hotelStripNav} ${styles.hotelStripNavPrev}`}
            aria-label="Previous photo"
            disabled={index <= 0}
            onClick={(e) => {
              e.stopPropagation();
              scrollTo(Math.max(0, index - 1));
            }}
          >
            ‹
          </button>
          <button
            type="button"
            className={`${styles.hotelStripNav} ${styles.hotelStripNavNext}`}
            aria-label="Next photo"
            disabled={index >= images.length - 1}
            onClick={(e) => {
              e.stopPropagation();
              scrollTo(Math.min(images.length - 1, index + 1));
            }}
          >
            ›
          </button>
        </>
      ) : null}
    </div>
  );
}
