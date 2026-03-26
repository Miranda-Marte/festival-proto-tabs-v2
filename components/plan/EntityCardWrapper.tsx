"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type SetStateAction,
} from "react";
import { EntityCard } from "@/components/figma/EntityCard";
import type { EntityCardDisplayProps } from "@/components/entityCardDisplay";
import {
  DEFAULT_ENTITY_CARD_IMAGE,
  ENTITY_CARD_IMAGES,
  getEntityCardGallery,
} from "@/data/entityCardImages";
import { isShuttleMultiFlow } from "@/data";
import {
  buildEntityCardMeta,
  filterValuableBenefitsForSingle,
  formatShuttleCardSummary,
  isEntitySoldOutOnCard,
  shouldSuppressDescriptionForTicketLineup,
  shouldUseEntityCardMedia,
} from "@/data/entityCardContent";
import type { PlanEntity } from "@/data/types";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";
import { getEntityDetailsCopy } from "@/data/entityDetailsCopy";
import { ConfigureMultiVariantBody } from "./ConfigureMultiVariantBody";
import { HotelPartnerConfigureBody } from "./HotelPartnerConfigureBody";
import { EntityDialog } from "./EntityDialog";
import { EntityDetailsModalBody } from "./EntityDetailsModalBody";
import { ModalQuantityRow } from "./ModalQuantityRow";
import { ShuttleModalBody } from "./ShuttleModalBody";
import styles from "./plan.module.css";

type EntityCardWrapperProps = {
  entity: PlanEntity;
  display: EntityCardDisplayProps;
};

function variantsKey(v?: Record<string, string>): string {
  if (!v || Object.keys(v).length === 0) return "__none__";
  return Object.keys(v)
    .sort()
    .map((k) => `${k}:${v[k]}`)
    .join("|");
}

function cartLineKey(entityId: string, variants?: Record<string, string>) {
  return `${entityId}|${variantsKey(variants)}`;
}

function useIsMobile() {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const fn = () => setMobile(mq.matches);
    fn();
    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", fn);
      return () => mq.removeEventListener("change", fn);
    }
    mq.addListener(fn);
    return () => mq.removeListener(fn);
  }, []);
  return mobile;
}

const TOAST_ADDED_EN = "Ticket added to cart";

export function EntityCardWrapper({ entity, display }: EntityCardWrapperProps) {
  const { addToCart, cart, updateQuantity } = useCart();
  const { showToast } = useToast();
  const isMobile = useIsMobile();
  const [addFeedbackTick, setAddFeedbackTick] = useState(0);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMode, setDialogMode] = useState<"configure" | "details">(
    "configure",
  );
  const [selectedByAxis, setSelectedByAxis] = useState<Record<string, string>>(
    () => {
      const init: Record<string, string> = {};
      entity.variantAxes?.forEach((axis) => {
        const first = axis.options[0];
        if (first) init[axis.id] = first;
      });
      return init;
    },
  );
  const [modalVariants, setModalVariants] = useState<Record<string, string>>(
    {},
  );
  const [modalQuantity, setModalQuantity] = useState(1);

  const lineKey = useMemo(
    () =>
      cartLineKey(
        entity.id,
        entity.type === "configurable_single" ? selectedByAxis : undefined,
      ),
    [entity.id, entity.type, selectedByAxis],
  );

  const quantity = useMemo(() => {
    const line = cart.find(
      (l) => cartLineKey(l.entityId, l.selectedVariants) === lineKey,
    );
    return line?.quantity ?? 0;
  }, [cart, lineKey]);

  const noopSetQuantity = useCallback((_q: SetStateAction<number>) => {
    /* cantidad controlada por el carrito */
  }, []);

  const galleryUrls = useMemo(() => {
    if (!shouldUseEntityCardMedia(entity)) return [] as string[];
    /* Hero + extras cuando existan: mismo carrusel / fullscreen en todas las cards con media */
    return getEntityCardGallery(entity.id);
  }, [entity]);

  const detailsImageUrl = useMemo(() => {
    if (galleryUrls.length > 0) return galleryUrls[0]!;
    if (!shouldUseEntityCardMedia(entity)) return null;
    return ENTITY_CARD_IMAGES[entity.id] ?? DEFAULT_ENTITY_CARD_IMAGE;
  }, [entity, galleryUrls]);

  const entityForCard = useMemo(() => {
    if (!shouldUseEntityCardMedia(entity)) return entity;
    const src = ENTITY_CARD_IMAGES[entity.id] ?? DEFAULT_ENTITY_CARD_IMAGE;
    return { ...entity, image: src } as PlanEntity;
  }, [entity]);

  const benefitsForCard = useMemo(() => {
    if (entity.id === "ticket-vip-deck-day") {
      return [
        "VIP entrance",
        "Elevated viewing deck",
        "Premium bar access",
      ];
    }
    if (entity.id === "ticket-vip-weekend") {
      return [
        "Access all festival days",
        "VIP deck access",
        "Fast lane entry",
      ];
    }
    if (
      entity.type === "exploratory" ||
      entity.type === "configurable_multi"
    ) {
      return undefined;
    }
    if (entity.type === "composite") {
      return display.benefits.length > 0 ? display.benefits : undefined;
    }
    if (entity.type === "configurable_single") {
      return filterValuableBenefitsForSingle(display.benefits);
    }
    return display.benefits.length > 0 ? display.benefits : undefined;
  }, [entity.type, entity.id, display.benefits]);

  const variantsForCard = useMemo(
    () =>
      entity.type === "configurable_single" ? display.variants : [],
    [entity.type, display.variants],
  );

  const { title, price, ctaLabel } = useMemo(() => {
    let cta = "Add";
    if (entity.type === "configurable_single") cta = "Configure";
    if (entity.type === "configurable_multi") cta = "Configure";
    if (entity.type === "exploratory") cta = "See details";

    return {
      title: display.title,
      price: new Intl.NumberFormat("en-EU", {
        style: "currency",
        currency: "EUR",
        maximumFractionDigits: 0,
      }).format(display.price),
      ctaLabel: cta,
    };
  }, [display.price, display.title, entity.type]);

  const cardMeta = useMemo(() => {
    const base = buildEntityCardMeta(entity);
    if (entity.id === "trans-shuttle") {
      const sum = formatShuttleCardSummary(selectedByAxis);
      return sum ? [...base, sum] : base;
    }
    if (entity.id === "hotel-room-only") {
      return [...base, `From ${price} · Configure for room & nights`];
    }
    return base;
  }, [entity, selectedByAxis, price]);

  const quantityVisible =
    entity.type !== "configurable_multi" && entity.type !== "exploratory";

  const openDialog = useCallback((mode: "configure" | "details") => {
    setDialogMode(mode);
    setDialogOpen(true);
  }, []);

  /** Image / title → details layer (placeholder); does not replace Configure CTA. */
  const openDetails = useCallback(() => {
    setDialogMode("details");
    setDialogOpen(true);
  }, []);

  /** Stable handler so EntityDialog escape/backdrop listeners do not churn on cart re-renders. */
  const closeDialog = useCallback(() => {
    setDialogOpen(false);
  }, []);

  useEffect(() => {
    if (!dialogOpen) {
      setModalVariants({});
      return;
    }
    if (dialogMode !== "configure") return;
    if (!entity.variantAxes?.length) return;

    if (isShuttleMultiFlow(entity)) {
      const axes = entity.variantAxes!;
      const originAxis = axes.find((a) => a.id === "origin")!;
      const dep = axes.find((a) => a.id === "departure")!;
      const ret = axes.find((a) => a.id === "return")!;
      setModalVariants({
        origin: selectedByAxis["origin"] ?? originAxis.options[0] ?? "",
        departure: dep.options[0] ?? "",
        return: ret.options[0] ?? "",
      });
      return;
    }

    if (entity.type === "configurable_multi") {
      const init: Record<string, string> = {};
      entity.variantAxes.forEach((axis) => {
        const fromCard = selectedByAxis[axis.id];
        init[axis.id] = fromCard ?? axis.options[0] ?? "";
      });
      setModalVariants(init);
    }
  }, [dialogOpen, dialogMode, entity, selectedByAxis]);

  useEffect(() => {
    if (!dialogOpen) setModalQuantity(1);
  }, [dialogOpen]);

  const overlayVariant = isMobile ? "sheet" : "modal";

  const hotelFooterAddRef = useRef<(() => void) | null>(null);
  const registerHotelFooterAdd = useCallback((fn: () => void) => {
    hotelFooterAddRef.current = fn;
  }, []);

  const triggerHotelAdd = useCallback(() => {
    hotelFooterAddRef.current?.();
  }, []);

  const footerShowsAddToCart =
    dialogMode === "details" || dialogMode === "configure";

  const handleModalAdd = useCallback(() => {
    if (dialogMode === "configure" && entity.id === "hotel-room-only") {
      hotelFooterAddRef.current?.();
      return;
    }

    const n = Math.min(99, Math.max(1, modalQuantity));

    if (dialogMode === "configure") {
      if (isShuttleMultiFlow(entity) && entity.variantAxes) {
        const depAxis = entity.variantAxes.find((a) => a.id === "departure")!;
        const retAxis = entity.variantAxes.find((a) => a.id === "return")!;
        const originAxis = entity.variantAxes.find((a) => a.id === "origin")!;
        const payload = {
          origin:
            selectedByAxis["origin"] ??
            modalVariants["origin"] ??
            originAxis.options[0],
          departure: modalVariants["departure"] ?? depAxis.options[0],
          return: modalVariants["return"] ?? retAxis.options[0],
        };
        for (let i = 0; i < n; i++) addToCart(entity, payload);
      } else if (entity.type === "configurable_multi" && entity.variantAxes) {
        const resolved: Record<string, string> = {};
        entity.variantAxes.forEach((axis) => {
          resolved[axis.id] =
            modalVariants[axis.id] ?? axis.options[0] ?? "";
        });
        for (let i = 0; i < n; i++) addToCart(entity, resolved);
      } else {
        for (let i = 0; i < n; i++) addToCart(entity, modalVariants);
      }
    } else {
      for (let i = 0; i < n; i++) {
        switch (entity.type) {
          case "exploratory":
            addToCart(entity, { flow: "exploratory" });
            break;
          case "configurable_single":
            addToCart(entity, selectedByAxis);
            break;
          case "composite":
            addToCart(entity);
            break;
          default:
            break;
        }
      }
    }
    showToast(TOAST_ADDED_EN);
    setAddFeedbackTick((n) => n + 1);
    setDialogOpen(false); /* add → close modal → same card still mounted under overlay */
  }, [
    addToCart,
    dialogMode,
    entity,
    modalQuantity,
    modalVariants,
    selectedByAxis,
    showToast,
  ]);

  const detailsCopy = useMemo(() => getEntityDetailsCopy(entity), [entity]);

  const detailsBenefitsList = useMemo(() => {
    if (entity.includedItems && entity.includedItems.length > 0) {
      return entity.includedItems;
    }
    return detailsCopy.keyFeatures;
  }, [entity.includedItems, detailsCopy.keyFeatures]);

  const detailsModalBody = useMemo(
    () => (
      <EntityDetailsModalBody
        entity={entity}
        title={title}
        description={detailsCopy.description}
        benefitsList={detailsBenefitsList}
        importantInfo={detailsCopy.importantInfo ?? []}
        imageUrl={detailsImageUrl}
        variants={variantsForCard}
        selectedByAxis={selectedByAxis}
        setSelectedByAxis={setSelectedByAxis}
      />
    ),
    [
      entity,
      title,
      detailsCopy.description,
      detailsCopy.importantInfo,
      detailsBenefitsList,
      detailsImageUrl,
      variantsForCard,
      selectedByAxis,
      setSelectedByAxis,
    ],
  );

  /** CTA only when quantity stepper is hidden (config_multi / exploratory → modal). */
  const handlePrimaryCta = useCallback(() => {
    switch (entity.type) {
      case "configurable_multi":
        openDialog("configure");
        break;
      case "exploratory":
        openDialog("details");
        break;
      default:
        break;
    }
  }, [entity.type, openDialog]);

  /** Direct purchase: stepper +/− sync cart (card has no CTA). */
  const handleQuantityIncrement = useCallback(() => {
    if (isEntitySoldOutOnCard(entity)) return;
    if (entity.type === "configurable_single") {
      addToCart(entity, selectedByAxis);
    } else {
      addToCart(entity);
    }
    showToast(TOAST_ADDED_EN);
    setAddFeedbackTick((n) => n + 1);
  }, [addToCart, entity, selectedByAxis, showToast]);

  const handleQuantityDecrement = useCallback(() => {
    const line = cart.find(
      (l) => cartLineKey(l.entityId, l.selectedVariants) === lineKey,
    );
    if (!line || line.quantity <= 0) return;
    updateQuantity(line.id, -1);
  }, [cart, lineKey, updateQuantity]);

  const configureModalBody =
    entity.type === "configurable_multi" &&
    entity.variantAxes &&
    entity.variantAxes.length > 0 ? (
      entity.id === "hotel-room-only" ? (
        <HotelPartnerConfigureBody
          entity={entity}
          galleryUrls={galleryUrls}
          formattedFromPrice={price}
          registerFooterAdd={registerHotelFooterAdd}
          triggerAddToCart={triggerHotelAdd}
          onAddRoom={(variants) => {
            addToCart(entity, variants);
            showToast(TOAST_ADDED_EN);
            setAddFeedbackTick((n) => n + 1);
            setDialogOpen(false);
          }}
        />
      ) : isShuttleMultiFlow(entity) ? (
        <ShuttleModalBody
          departureAxis={
            entity.variantAxes.find((a) => a.id === "departure")!
          }
          returnAxis={entity.variantAxes.find((a) => a.id === "return")!}
          departure={
            modalVariants["departure"] ??
            entity.variantAxes.find((a) => a.id === "departure")!.options[0] ??
            ""
          }
          returnTime={
            modalVariants["return"] ??
            entity.variantAxes.find((a) => a.id === "return")!.options[0] ??
            ""
          }
          onDepartureChange={(v) =>
            setModalVariants((p) => ({ ...p, departure: v }))
          }
          onReturnChange={(v) =>
            setModalVariants((p) => ({ ...p, return: v }))
          }
        />
      ) : (
        <ConfigureMultiVariantBody
          axes={entity.variantAxes}
          modalVariants={modalVariants}
          setModalVariants={setModalVariants}
        />
      )
    ) : (
      <p className={styles.overlayPlaceholder}>
        Configure options for this product (placeholder).
      </p>
    );

  /* Card stays mounted; modal is portal overlay only (no body scroll lock → list scroll preserved). */
  return (
    <>
      <EntityCard
        entity={entityForCard}
        title={title}
        price={price}
        ctaLabel={ctaLabel}
        meta={cardMeta}
        variants={variantsForCard}
        dependency={display.dependency}
        benefits={benefitsForCard}
        selectedByAxis={selectedByAxis}
        setSelectedByAxis={setSelectedByAxis}
        quantity={quantity}
        setQuantity={noopSetQuantity}
        quantityVisible={quantityVisible}
        onPrimaryCta={handlePrimaryCta}
        onQuantityIncrement={quantityVisible ? handleQuantityIncrement : undefined}
        onQuantityDecrement={quantityVisible ? handleQuantityDecrement : undefined}
        galleryImages={galleryUrls}
        suppressDescription={shouldSuppressDescriptionForTicketLineup(entity)}
        metaClampTwoLines={shouldSuppressDescriptionForTicketLineup(entity)}
        addFeedbackTick={addFeedbackTick}
        onDetailsClick={
          entity.type === "configurable_multi" ? undefined : openDetails
        }
      />
      <EntityDialog
        open={dialogOpen}
        onClose={closeDialog}
        title={entity.name}
        variant={overlayVariant}
        onAddToCart={handleModalAdd}
        footerShowsAddToCart={
          footerShowsAddToCart &&
          !(entity.id === "hotel-room-only" && dialogMode === "configure")
        }
        showFooter={
          !(entity.id === "hotel-room-only" && dialogMode === "configure")
        }
        titleClassName={
          (entity.id === "hotel-room-only" && dialogMode === "configure") ||
          dialogMode === "details"
            ? styles.overlayTitleSrOnly
            : undefined
        }
      >
        {dialogMode === "configure" ? (
          <>
            {configureModalBody}
            {entity.id !== "hotel-room-only" ? (
              <ModalQuantityRow
                quantity={modalQuantity}
                onDecrement={() =>
                  setModalQuantity((q) => Math.max(1, q - 1))
                }
                onIncrement={() =>
                  setModalQuantity((q) => Math.min(99, q + 1))
                }
              />
            ) : null}
          </>
        ) : (
          <>
            {detailsModalBody}
            <ModalQuantityRow
              quantity={modalQuantity}
              onDecrement={() =>
                setModalQuantity((q) => Math.max(1, q - 1))
              }
              onIncrement={() =>
                setModalQuantity((q) => Math.min(99, q + 1))
              }
            />
          </>
        )}
      </EntityDialog>
    </>
  );
}
