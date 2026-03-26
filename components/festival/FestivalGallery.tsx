"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import { EntityGalleryModal } from "@/components/plan/EntityGalleryModal";
import {
  FESTIVAL_GALLERY_IMAGES,
  FESTIVAL_GRID_MAIN_SRC,
  FESTIVAL_GRID_MODAL_INDICES,
  FESTIVAL_GRID_THUMB_SRCS,
} from "@/data/festivalGallery";
import styles from "./festival-gallery.module.css";

const MODAL_IMAGES = [...FESTIVAL_GALLERY_IMAGES];

function IconHeart({ filled }: { filled: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden>
      {filled ? (
        <path
          fill="currentColor"
          d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
        />
      ) : (
        <path
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
          d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
        />
      )}
    </svg>
  );
}

function IconShare() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="18" cy="5" r="3" stroke="currentColor" strokeWidth="1.75" />
      <circle cx="6" cy="12" r="3" stroke="currentColor" strokeWidth="1.75" />
      <circle cx="18" cy="19" r="3" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M8.59 13.51l6.83 3.98M15.42 6.51L8.59 10.49"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconGalleryGrid() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M3 3h7v7H3V3zm11 0h7v7h-7V3zM3 14h7v7H3v-7zm11 0h7v7h-7v-7z"
        fill="currentColor"
      />
    </svg>
  );
}

export function FestivalGallery() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalInitial, setModalInitial] = useState(0);
  const [favorite, setFavorite] = useState(false);

  const openModal = useCallback((galleryIndex: number) => {
    setModalInitial(galleryIndex);
    setModalOpen(true);
  }, []);

  const onShare = useCallback(async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    try {
      if (navigator.share) {
        await navigator.share({ title: document.title, url });
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
      }
    } catch {
      /* user cancelled or API missing */
    }
  }, []);

  const mainSizes =
    "(min-width: 901px) min(52vw, 42rem), min(92vw, 36rem)";
  const thumbSizes =
    "(min-width: 901px) min(22vw, 18rem), min(44vw, 12rem)";

  return (
    <section className={styles.root} aria-label="Festival">
      <div className={styles.hero}>
        <div className={styles.grid}>
          <button
            type="button"
            className={styles.mainTile}
            aria-label="Open main festival photo in gallery"
            onClick={() => openModal(FESTIVAL_GRID_MODAL_INDICES[0])}
          >
            <Image
              className={styles.tileImg}
              src={FESTIVAL_GRID_MAIN_SRC}
              alt="Awakenings Festival — main stage and crowd"
              fill
              priority
              sizes={mainSizes}
              quality={90}
            />
          </button>
          {FESTIVAL_GRID_THUMB_SRCS.map((src, i) => {
            const modalIdx = FESTIVAL_GRID_MODAL_INDICES[i + 1];
            const isGalleryCorner = i === FESTIVAL_GRID_THUMB_SRCS.length - 1;
            const posClass = [styles.thumbP1, styles.thumbP2, styles.thumbP3, styles.thumbP4][i];
            return (
              <div key={src} className={`${styles.thumbWrap} ${posClass}`}>
                <button
                  type="button"
                  className={styles.thumbTile}
                  aria-label={`Open photo ${i + 2} of 5 in gallery`}
                  onClick={() => openModal(modalIdx)}
                >
                  <Image
                    className={styles.tileImg}
                    src={src}
                    alt=""
                    fill
                    sizes={thumbSizes}
                    quality={85}
                  />
                </button>
                {isGalleryCorner ? (
                  <button
                    type="button"
                    className={styles.galleryPill}
                    onClick={() => openModal(FESTIVAL_GRID_MODAL_INDICES[0])}
                  >
                    <IconGalleryGrid />
                    <span>Gallery</span>
                  </button>
                ) : null}
              </div>
            );
          })}
        </div>

        <div className={styles.actionStack}>
          <button
            type="button"
            className={styles.roundBtn}
            aria-label={favorite ? "Remove from favorites" : "Add to favorites"}
            aria-pressed={favorite}
            onClick={() => setFavorite((v) => !v)}
          >
            <span className={favorite ? styles.favoriteOn : styles.favoriteOff}>
              <IconHeart filled={favorite} />
            </span>
          </button>
          <button type="button" className={styles.roundBtn} aria-label="Share" onClick={onShare}>
            <span className={styles.shareIcon}>
              <IconShare />
            </span>
          </button>
        </div>
      </div>

      <EntityGalleryModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        images={MODAL_IMAGES}
        initialIndex={modalInitial}
        title="Gallery"
      />
    </section>
  );
}
