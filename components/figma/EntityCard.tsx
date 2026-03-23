"use client";

import Image from "next/image";
import type { Dispatch, SetStateAction } from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { isShuttleMultiFlow } from "@/data";
import type { PlanEntity } from "@/data/types";
import styles from "./EntityCard.module.css";

export function EntityCard(props: {
  entity: PlanEntity;
  title: string;
  price: string;
  ctaLabel: string;
  benefits?: string[];
  selectedByAxis: Record<string, string>;
  setSelectedByAxis: Dispatch<SetStateAction<Record<string, string>>>;
  quantity: number;
  setQuantity: Dispatch<SetStateAction<number>>;
  /** When true: direct-purchase flow (stepper only, no CTA). When false: CTA opens modal / details. */
  quantityVisible: boolean;
  onPrimaryCta: () => void;
  /** Direct purchase: +/− update cart (provided when quantityVisible). */
  onQuantityIncrement?: () => void;
  onQuantityDecrement?: () => void;
  /** Hero + extra photos; scroll horizontal en la card cuando hay varias. */
  galleryImages?: string[];
  /** Incrementar tras añadir al carrito para microinteracción en el stepper/CTA. */
  addFeedbackTick?: number;
}) {
  const {
    entity,
    title,
    price,
    ctaLabel,
    benefits,
    selectedByAxis,
    setSelectedByAxis,
    quantity,
    setQuantity,
    quantityVisible,
    onPrimaryCta,
    onQuantityIncrement,
    onQuantityDecrement,
    galleryImages: galleryImagesProp,
    addFeedbackTick = 0,
  } = props;

  const galleryImages = galleryImagesProp ?? [];

  const showVariants =
    entity.type === "configurable_single" &&
    Boolean(entity.variantAxes?.length);

  const shuttleFlow = isShuttleMultiFlow(entity);
  const originAxis = shuttleFlow
    ? entity.variantAxes?.find((a) => a.id === "origin")
    : undefined;

  const showBenefits = Array.isArray(benefits) && benefits.length > 0;

  const [cardSlideIndex, setCardSlideIndex] = useState(0);
  const [footerAddPulse, setFooterAddPulse] = useState(false);
  const stripRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (addFeedbackTick < 1) return;
    setFooterAddPulse(true);
    const id = window.setTimeout(() => setFooterAddPulse(false), 620);
    return () => window.clearTimeout(id);
  }, [addFeedbackTick]);

  const legacySrc = (entity as any).image
    ? String((entity as any).image)
    : "";
  const imageUrls: string[] =
    galleryImages.length > 0
      ? galleryImages
      : legacySrc
        ? [legacySrc]
        : [];
  const hasImages = imageUrls.length > 0;
  const showGalleryBadge = imageUrls.length > 1;
  const badgeCount = imageUrls.length;
  const showDots = imageUrls.length > 1;

  const galleryKey = galleryImages.join("|");
  useEffect(() => {
    setCardSlideIndex(0);
    const el = stripRef.current;
    if (el) el.scrollLeft = 0;
  }, [entity.id, galleryImages.length, galleryKey]);

  const updateIndexFromScroll = useCallback(() => {
    const el = stripRef.current;
    if (!el || imageUrls.length <= 1) return;
    const w = el.clientWidth;
    if (w <= 0) return;
    const idx = Math.round(el.scrollLeft / w);
    setCardSlideIndex(Math.min(Math.max(0, idx), imageUrls.length - 1));
  }, [imageUrls.length]);

  const scrollToSlide = useCallback(
    (index: number) => {
      const el = stripRef.current;
      if (!el) return;
      const w = el.clientWidth;
      el.scrollTo({ left: index * w, behavior: "smooth" });
      setCardSlideIndex(index);
    },
    [],
  );

  const metaLines = (entity as any).meta
    ? String((entity as any).meta)
        .split("|")
        .map((s) => s.trim())
        .filter(Boolean)
    : [];

  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        {hasImages ? (
          <div
            ref={stripRef}
            className={styles.imageStrip}
            role="region"
            aria-label={
              imageUrls.length > 1
                ? "Photos — scroll sideways to see more"
                : "Photo"
            }
            tabIndex={0}
            onScroll={updateIndexFromScroll}
          >
            {imageUrls.map((src, i) => (
              <div key={`${src}-${i}`} className={styles.imageSlide}>
                <Image
                  className={styles.image}
                  src={src}
                  alt={imageUrls.length > 1 ? `${title} — photo ${i + 1}` : title}
                  fill
                  sizes="(max-width: 900px) 100vw, 340px"
                  priority={i === 0}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className={styles.imagePlaceholder} aria-hidden />
        )}
        {showGalleryBadge ? (
          <span
            className={styles.imageGalleryBadge}
            aria-label={`${badgeCount} photos`}
          >
            <span className={styles.galleryIcon} aria-hidden />
            <span aria-hidden>{badgeCount}</span>
          </span>
        ) : null}
        {showDots ? (
          <div
            className={styles.dots}
            role="tablist"
            aria-label="Photo indicators"
          >
            {imageUrls.map((_, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={i === cardSlideIndex}
                className={
                  i === cardSlideIndex
                    ? `${styles.dotBtn} ${styles.dotBtnActive}`
                    : styles.dotBtn
                }
                onClick={(e) => {
                  e.stopPropagation();
                  scrollToSlide(i);
                }}
                aria-label={`Go to photo ${i + 1}`}
              />
            ))}
          </div>
        ) : null}
      </div>

      <div className={styles.content}>
        <div className={styles.lead}>
          <div className={styles.header}>
            <h3 className={styles.title}>{title}</h3>
            {(entity as any).badge ? (
              <span className={styles.badge}>{String((entity as any).badge)}</span>
            ) : null}
          </div>
          {metaLines.length > 0 ? (
            <div className={styles.meta}>
              {metaLines.map((line, i) => (
                <p key={i} className={styles.metaLine}>
                  {line}
                </p>
              ))}
            </div>
          ) : null}
          {entity.description ? (
            <p className={styles.description}>{entity.description}</p>
          ) : null}
        </div>

        {originAxis ? (
          <div className={styles.originField}>
            <label
              className={styles.originLabel}
              htmlFor={`origin-${entity.id}`}
            >
              {originAxis.label}
            </label>
            <select
              id={`origin-${entity.id}`}
              className={styles.originSelect}
              value={
                selectedByAxis[originAxis.id] ?? originAxis.options[0] ?? ""
              }
              onChange={(e) =>
                setSelectedByAxis((prev) => ({
                  ...prev,
                  [originAxis.id]: e.target.value,
                }))
              }
            >
              {originAxis.options.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        ) : null}

        {showVariants && entity.variantAxes ? (
          <div className={styles.variantStack}>
            {entity.variantAxes.map((axis) => (
              <div key={axis.id} className={styles.axis}>
                <span className={styles.axisLabel}>{axis.label}</span>
                <div
                  className={
                    axis.options.length > 6
                      ? `${styles.selectionGroup} ${styles.selectionGroupDense}`
                      : styles.selectionGroup
                  }
                  role="group"
                  aria-label={axis.label}
                >
                  {axis.options.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      className={
                        selectedByAxis[axis.id] === opt
                          ? `${styles.pill} ${styles.pillSelected}`
                          : styles.pill
                      }
                      aria-pressed={selectedByAxis[axis.id] === opt}
                      onClick={() =>
                        setSelectedByAxis((prev) => ({
                          ...prev,
                          [axis.id]: opt,
                        }))
                      }
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : null}

        {showBenefits ? (
          <div className={styles.benefitsBlock}>
            <ul className={styles.benefits}>
              {benefits.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </div>
        ) : null}

        {(entity as any).dependency ? (
          <div className={styles.dependency}>
            <p className={styles.dependencyTitle}>Dependency notice</p>
            <p className={styles.dependencyText}>
              {String((entity as any).dependency)}
            </p>
          </div>
        ) : null}

        <footer
          className={
            footerAddPulse ? `${styles.footer} ${styles.footerAddPulse}` : styles.footer
          }
        >
          {quantityVisible ? (
            <div className={styles.priceRowWithStepper}>
              <div className={styles.price}>
                {price}
                <span className={styles.fees}> + fees</span>
              </div>
              <div className={styles.qty}>
                <button
                  type="button"
                  className={styles.qtyBtnMinus}
                  aria-label="Decrease quantity"
                  disabled={quantity <= 0}
                  onClick={
                    onQuantityDecrement ??
                    (() => setQuantity((q) => Math.max(0, q - 1)))
                  }
                >
                  {/* SVG: el glifo Unicode − suele no renderizarse en varios webfonts */}
                  <svg
                    className={styles.qtyMinusIcon}
                    viewBox="0 0 24 24"
                    width={14}
                    height={14}
                    aria-hidden
                  >
                    <rect
                      x={5}
                      y={11}
                      width={14}
                      height={2}
                      rx={0.5}
                      fill="currentColor"
                    />
                  </svg>
                </button>
                <span className={styles.qtyValue}>{quantity}</span>
                <button
                  type="button"
                  className={styles.qtyBtnPlus}
                  aria-label="Increase quantity"
                  onClick={
                    onQuantityIncrement ??
                    (() => setQuantity((q) => Math.min(99, q + 1)))
                  }
                >
                  +
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className={styles.priceRow}>
                <div className={styles.price}>
                  {price}
                  <span className={styles.fees}> + fees</span>
                </div>
              </div>
              <div className={styles.actionsRow}>
                <button type="button" className={styles.cta} onClick={onPrimaryCta}>
                  {ctaLabel}
                </button>
              </div>
            </>
          )}
        </footer>
      </div>
    </article>
  );
}
