"use client";

import Image from "next/image";
import type { Dispatch, KeyboardEvent, PointerEvent, SetStateAction } from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { EntityVariantAxis, PlanEntity } from "@/data/types";
import {
  formatChipAxisLabelForCard,
  resolveListingTagTone,
} from "@/data/entityCardContent";
import { EntityGalleryModal } from "@/components/plan/EntityGalleryModal";
import styles from "./EntityCard.module.css";

export function EntityCard(props: {
  entity: PlanEntity;
  title: string;
  price: string;
  ctaLabel: string;
  /** Lines under the title (dates, summaries, etc.). */
  meta: string[];
  /** Axes shown as variant selectors on the card. */
  variants: EntityVariantAxis[];
  /** Optional dependency notice (e.g. requires another product). */
  dependency?: string;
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
  /**
   * URLs de imagen; `[]` = sin bloque media (no usar fallback legacy).
   * Si se omite la prop, se usa `entity.image` legacy.
   */
  galleryImages?: string[];
  /** Oculta descripción cuando el lineup va en meta (día tickets). */
  suppressDescription?: boolean;
  /** Limita meta a 2 líneas (lineup). */
  metaClampTwoLines?: boolean;
  /** Incrementar tras añadir al carrito para microinteracción en el stepper/CTA. */
  addFeedbackTick?: number;
  /** Abre el modal de detalles (solo enlace «More details»). */
  onDetailsClick?: () => void;
}) {
  const {
    entity,
    title,
    price,
    ctaLabel,
    meta: metaLines,
    variants,
    dependency,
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
    suppressDescription = false,
    metaClampTwoLines = false,
    addFeedbackTick = 0,
    onDetailsClick,
  } = props;

  const showVariants =
    entity.type === "configurable_single" && variants.length > 0;

  /** Carruseles de tickets: lead crece para alinear Wave + precio abajo entre cards. */
  const isTicketWaveCard =
    entity.id.startsWith("ticket-") && showVariants;

  /** Origin on card only for configurable_single SKUs that expose an origin axis (not shuttle/bus). */
  const originAxis =
    entity.type === "configurable_single"
      ? variants.find((a) => a.id === "origin")
      : undefined;

  const showBenefits = Array.isArray(benefits) && benefits.length > 0;

  const isCampingSku = entity.id.startsWith("camp-");
  const isVipSku =
    entity.id === "ticket-vip-deck-day" ||
    entity.id === "ticket-vip-weekend";
  const leadBenefitsPreview =
    (isCampingSku || isVipSku) &&
    showBenefits &&
    onDetailsClick &&
    benefits &&
    benefits.length > 0
      ? benefits.slice(0, isVipSku ? 3 : 2)
      : [];

  const showDescription =
    Boolean(entity.description?.trim()) &&
    entity.type === "configurable_single" &&
    !suppressDescription;

  const [cardSlideIndex, setCardSlideIndex] = useState(0);
  const [footerAddPulse, setFooterAddPulse] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [galleryInitialIndex, setGalleryInitialIndex] = useState(0);
  const stripRef = useRef<HTMLDivElement>(null);
  const stripPointerRef = useRef<{
    down: boolean;
    x: number;
    y: number;
    moved: boolean;
  }>({ down: false, x: 0, y: 0, moved: false });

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
    galleryImagesProp !== undefined
      ? galleryImagesProp
      : legacySrc
        ? [legacySrc]
        : [];
  const hasImages = imageUrls.length > 0;
  const useCarousel = imageUrls.length > 1;
  const showGalleryBadge = useCarousel && imageUrls.length > 1;
  const badgeCount = imageUrls.length;
  const listingTag = entity.listingTag?.trim() ?? "";
  const listingTagTone = resolveListingTagTone(entity);
  const soldOut = listingTagTone === "sold_out";
  const showDots = useCarousel && imageUrls.length > 1;

  const listingTagClass =
    listingTagTone === "selling_fast"
      ? styles.entityListingTagSellingFast
      : listingTagTone === "limited"
        ? styles.entityListingTagLimited
        : "";

  const galleryKey = (galleryImagesProp ?? []).join("|");
  useEffect(() => {
    setCardSlideIndex(0);
    const el = stripRef.current;
    if (el) el.scrollLeft = 0;
  }, [entity.id, galleryImagesProp?.length, galleryKey, useCarousel]);

  const updateIndexFromScroll = useCallback(() => {
    const el = stripRef.current;
    if (!el || !useCarousel || imageUrls.length <= 1) return;
    const w = el.clientWidth;
    if (w <= 0) return;
    const idx = Math.round(el.scrollLeft / w);
    setCardSlideIndex(Math.min(Math.max(0, idx), imageUrls.length - 1));
  }, [imageUrls.length, useCarousel]);

  const scrollToSlide = useCallback(
    (index: number) => {
      const el = stripRef.current;
      if (!el || !useCarousel) return;
      const w = el.clientWidth;
      el.scrollTo({ left: index * w, behavior: "smooth" });
      setCardSlideIndex(index);
    },
    [useCarousel],
  );

  const openGallery = useCallback(() => {
    if (imageUrls.length === 0) return;
    if (!useCarousel) {
      setGalleryInitialIndex(0);
      setGalleryOpen(true);
      return;
    }
    const el = stripRef.current;
    let idx = cardSlideIndex;
    if (el) {
      const w = el.clientWidth;
      if (w > 0) {
        idx = Math.round(el.scrollLeft / w);
        idx = Math.min(Math.max(0, idx), imageUrls.length - 1);
      }
    }
    setGalleryInitialIndex(idx);
    setGalleryOpen(true);
  }, [cardSlideIndex, imageUrls.length, useCarousel]);

  const goCarouselPrev = useCallback(() => {
    scrollToSlide(Math.max(0, cardSlideIndex - 1));
  }, [cardSlideIndex, scrollToSlide]);

  const goCarouselNext = useCallback(() => {
    scrollToSlide(Math.min(imageUrls.length - 1, cardSlideIndex + 1));
  }, [cardSlideIndex, imageUrls.length, scrollToSlide]);

  const onStripPointerDown = useCallback((e: PointerEvent<HTMLDivElement>) => {
    stripPointerRef.current = {
      down: true,
      x: e.clientX,
      y: e.clientY,
      moved: false,
    };
  }, []);

  const onStripPointerMove = useCallback((e: PointerEvent<HTMLDivElement>) => {
    if (!stripPointerRef.current.down) return;
    const d = stripPointerRef.current;
    if (
      Math.abs(e.clientX - d.x) > 10 ||
      Math.abs(e.clientY - d.y) > 10
    ) {
      stripPointerRef.current = { ...d, moved: true };
    }
  }, []);

  const onStripPointerUp = useCallback(
    (e: PointerEvent<HTMLDivElement>) => {
      if (!stripPointerRef.current.down) return;
      const { moved } = stripPointerRef.current;
      stripPointerRef.current.down = false;
      if (!moved) {
        e.preventDefault();
        openGallery();
      }
    },
    [openGallery],
  );

  const onStripPointerCancel = useCallback(() => {
    stripPointerRef.current.down = false;
  }, []);

  const onSinglePaneKeyDown = useCallback(
    (e: KeyboardEvent<HTMLDivElement>) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openGallery();
      }
    },
    [openGallery],
  );

  /** Etiqueta listing junto al título (no sobre la imagen). */
  const showListingTagInHeader =
    !soldOut && (Boolean(listingTag) || isTicketWaveCard);

  const leadBody = (
    <>
      {metaLines.length > 0 ? (
        <div className={styles.meta}>
          {metaLines.map((line, i) => (
            <p
              key={i}
              className={
                metaClampTwoLines
                  ? `${styles.metaLine} ${styles.metaLineClamp}`
                  : styles.metaLine
              }
            >
              {line}
            </p>
          ))}
        </div>
      ) : null}
      {showDescription ? (
        <p className={`${styles.description} ${styles.descriptionClamp}`}>
          {entity.description}
        </p>
      ) : null}
      {leadBenefitsPreview.length > 0 ? (
        <ul className={`${styles.benefits} ${styles.benefitsPreview}`}>
          {leadBenefitsPreview.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>
      ) : null}
      {onDetailsClick ? (
        <button
          type="button"
          className={styles.moreDetailsLink}
          onClick={() => onDetailsClick()}
        >
          <span className={styles.moreDetailsLinkText}>More details</span>
          <span className={styles.moreDetailsLinkArrow} aria-hidden>
            →
          </span>
        </button>
      ) : null}
    </>
  );

  return (
    <>
    <article
      id={`plan-entity-${entity.id}`}
      tabIndex={-1}
      className={soldOut ? `${styles.card} ${styles.cardSoldOut}` : styles.card}
    >
      {hasImages ? (
        <div className={styles.imageWrapper}>
          {useCarousel ? (
            <>
              <div
                ref={stripRef}
                className={styles.imageStrip}
                role="region"
                aria-label="Image gallery — swipe or use arrows to change photo. Tap to view full screen."
                tabIndex={0}
                onScroll={updateIndexFromScroll}
                onPointerDown={onStripPointerDown}
                onPointerMove={onStripPointerMove}
                onPointerUp={onStripPointerUp}
                onPointerCancel={onStripPointerCancel}
              >
                {imageUrls.map((src, i) => (
                  <div key={`${src}-${i}`} className={styles.imageSlide}>
                    <Image
                      className={styles.image}
                      src={src}
                      alt={`${title} — ${i + 1} / ${imageUrls.length}`}
                      fill
                      sizes="(max-width: 900px) 100vw, 340px"
                      priority={i === 0}
                      draggable={false}
                    />
                  </div>
                ))}
              </div>
              <button
                type="button"
                className={`${styles.carouselArrow} ${styles.carouselArrowPrev}`}
                aria-label="Previous image"
                disabled={cardSlideIndex <= 0}
                onClick={(e) => {
                  e.stopPropagation();
                  goCarouselPrev();
                }}
              >
                <span aria-hidden>‹</span>
              </button>
              <button
                type="button"
                className={`${styles.carouselArrow} ${styles.carouselArrowNext}`}
                aria-label="Next image"
                disabled={cardSlideIndex >= imageUrls.length - 1}
                onClick={(e) => {
                  e.stopPropagation();
                  goCarouselNext();
                }}
              >
                <span aria-hidden>›</span>
              </button>
              {showGalleryBadge ? (
                <span
                  className={styles.imageGalleryBadge}
                  data-block-details
                  aria-label={`${badgeCount} images`}
                >
                  <span className={styles.galleryIcon} aria-hidden />
                  <span aria-hidden>{badgeCount}</span>
                </span>
              ) : null}
              {showDots ? (
                <div
                  className={styles.dots}
                  data-block-details
                  role="tablist"
                  aria-label="Image indicators"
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
                      aria-label={`Go to image ${i + 1}`}
                    />
                  ))}
                </div>
              ) : null}
            </>
          ) : (
            <>
              <div
                className={styles.imageSinglePane}
                role="button"
                tabIndex={0}
                aria-label={`${title} — view full screen`}
                onClick={() => openGallery()}
                onKeyDown={onSinglePaneKeyDown}
              >
                <Image
                  className={styles.image}
                  src={imageUrls[0]!}
                  alt=""
                  fill
                  sizes="(max-width: 900px) 100vw, 340px"
                  priority
                  draggable={false}
                />
              </div>
            </>
          )}
        </div>
      ) : null}

      <div
        className={
          isTicketWaveCard
            ? `${styles.content} ${styles.contentTicketWaveLayout}`
            : styles.content
        }
      >
        <div className={styles.lead}>
          <div className={styles.header}>
            <h4 className={styles.title}>{title}</h4>
            {showListingTagInHeader ? (
              <div
                className={
                  isTicketWaveCard && !listingTag
                    ? `${styles.titleTagsWrap} ${styles.titleTagsWrapTicketStub}`
                    : styles.titleTagsWrap
                }
                aria-hidden={isTicketWaveCard && !listingTag}
              >
                {listingTag ? (
                  <span
                    className={
                      listingTagClass
                        ? `${styles.entityListingTag} ${styles.entityListingTagInTitle} ${listingTagClass}`
                        : `${styles.entityListingTag} ${styles.entityListingTagInTitle}`
                    }
                  >
                    {listingTag}
                  </span>
                ) : null}
              </div>
            ) : null}
          </div>
          {isTicketWaveCard ? (
            <div className={styles.leadRestTicket}>{leadBody}</div>
          ) : (
            leadBody
          )}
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

        {showVariants ? (
          <div className={styles.variantStack}>
            {variants.map((axis) => (
              <div key={axis.id} className={styles.axis}>
                <span className={styles.axisLabel}>
                  {formatChipAxisLabelForCard(axis)}
                </span>
                <div
                  className={
                    axis.options.length > 6
                      ? `${styles.selectionGroup} ${styles.selectionGroupDense}`
                      : styles.selectionGroup
                  }
                  role="group"
                  aria-label={formatChipAxisLabelForCard(axis)}
                >
                  {axis.options.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      disabled={soldOut}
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

        {showBenefits && !onDetailsClick ? (
          <div className={styles.benefitsBlock}>
            <ul className={styles.benefits}>
              {benefits.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </div>
        ) : null}

        {dependency ? (
          <div className={styles.dependency}>
            <p className={styles.dependencyText}>{dependency}</p>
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
              {soldOut ? (
                <div className={styles.soldOutPill} role="status">
                  SOLD OUT
                </div>
              ) : (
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
              )}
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
                <button
                  type="button"
                  className={styles.cta}
                  disabled={soldOut}
                  onClick={onPrimaryCta}
                >
                  {ctaLabel}
                </button>
              </div>
            </>
          )}
        </footer>
      </div>
    </article>
    {hasImages ? (
      <EntityGalleryModal
        open={galleryOpen}
        onClose={() => setGalleryOpen(false)}
        images={imageUrls}
        initialIndex={galleryInitialIndex}
        title={title}
      />
    ) : null}
    </>
  );
}
