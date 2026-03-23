"use client";

import Image from "next/image";
import { useCallback, useEffect, useId, useState } from "react";
import { createPortal } from "react-dom";
import styles from "./entityGalleryModal.module.css";

type EntityGalleryModalProps = {
  open: boolean;
  onClose: () => void;
  images: string[];
  initialIndex?: number;
  title: string;
};

export function EntityGalleryModal({
  open,
  onClose,
  images,
  initialIndex = 0,
  title,
}: EntityGalleryModalProps) {
  const [index, setIndex] = useState(initialIndex);
  const titleId = useId();

  useEffect(() => {
    if (open) setIndex(initialIndex);
  }, [open, initialIndex]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const go = useCallback(
    (delta: number) => {
      setIndex((i) => {
        const n = images.length;
        if (n === 0) return 0;
        return (i + delta + n) % n;
      });
    },
    [images.length],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose, go]);

  if (!open || images.length === 0) return null;

  const node = (
    <div className={styles.root}>
      <button
        type="button"
        className={styles.backdrop}
        aria-label="Close gallery"
        onClick={onClose}
      />
      <div
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <div className={styles.topBar}>
          <h2 id={titleId} className={styles.title}>
            {title}
          </h2>
          <button
            type="button"
            className={styles.close}
            onClick={onClose}
            aria-label="Close"
          >
            ×
          </button>
        </div>
        <div className={styles.stage}>
          {images.length > 1 ? (
            <button
              type="button"
              className={`${styles.nav} ${styles.navPrev}`}
              onClick={() => go(-1)}
              aria-label="Previous image"
            >
              ‹
            </button>
          ) : null}
          <div className={styles.imageWrap}>
            <Image
              src={images[index]}
              alt={`${title} — ${index + 1} of ${images.length}`}
              fill
              className={styles.image}
              sizes="(max-width: 900px) 96vw, 900px"
              priority
            />
          </div>
          {images.length > 1 ? (
            <button
              type="button"
              className={`${styles.nav} ${styles.navNext}`}
              onClick={() => go(1)}
              aria-label="Next image"
            >
              ›
            </button>
          ) : null}
        </div>
        {images.length > 1 ? (
          <p className={styles.counter} aria-live="polite">
            {index + 1} / {images.length}
          </p>
        ) : null}
      </div>
    </div>
  );

  if (typeof document === "undefined") return null;
  return createPortal(node, document.body);
}
