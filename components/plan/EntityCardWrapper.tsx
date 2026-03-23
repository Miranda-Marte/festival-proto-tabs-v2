"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type SetStateAction,
} from "react";
import { EntityCard } from "@/components/figma/EntityCard";
import { ENTITY_CARD_IMAGES, getEntityCardGallery } from "@/data/entityCardImages";
import { isShuttleMultiFlow } from "@/data";
import type { PlanEntity } from "@/data/types";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";
import { EntityDialog } from "./EntityDialog";
import { ShuttleModalBody } from "./ShuttleModalBody";
import styles from "./plan.module.css";

type EntityCardWrapperProps = {
  entity: PlanEntity;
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

export function EntityCardWrapper({ entity }: EntityCardWrapperProps) {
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

  const galleryUrls = useMemo(
    () => getEntityCardGallery(entity.id),
    [entity.id],
  );

  const entityForCard = useMemo(() => {
    const src = ENTITY_CARD_IMAGES[entity.id];
    if (!src) return entity;
    return { ...entity, image: src } as PlanEntity;
  }, [entity]);

  const { title, price, ctaLabel, benefits } = useMemo(() => {
    let cta = "Add";
    if (entity.type === "configurable_single") cta = "Configure";
    if (entity.type === "configurable_multi") cta = "View options";
    if (entity.type === "exploratory") cta = "See details";

    const inc =
      Array.isArray(entity.includedItems) && entity.includedItems.length > 0
        ? entity.includedItems
        : undefined;

    return {
      title: entity.name,
      price: new Intl.NumberFormat("en-EU", {
        style: "currency",
        currency: "EUR",
        maximumFractionDigits: 0,
      }).format(entity.price),
      ctaLabel: cta,
      benefits: inc,
    };
  }, [entity]);

  const quantityVisible =
    entity.type !== "configurable_multi" && entity.type !== "exploratory";

  const openDialog = useCallback((mode: "configure" | "details") => {
    setDialogMode(mode);
    setDialogOpen(true);
  }, []);

  useEffect(() => {
    if (!dialogOpen) {
      setModalVariants({});
      return;
    }
    if (dialogMode !== "configure" || !isShuttleMultiFlow(entity)) {
      return;
    }
    const axes = entity.variantAxes!;
    const originAxis = axes.find((a) => a.id === "origin")!;
    const dep = axes.find((a) => a.id === "departure")!;
    const ret = axes.find((a) => a.id === "return")!;
    setModalVariants({
      origin: selectedByAxis["origin"] ?? originAxis.options[0] ?? "",
      departure: dep.options[0] ?? "",
      return: ret.options[0] ?? "",
    });
  }, [dialogOpen, dialogMode, entity, selectedByAxis]);

  const overlayVariant = isMobile ? "sheet" : "modal";
  const needsOverlay =
    entity.type === "configurable_multi" || entity.type === "exploratory";

  const handleModalAdd = useCallback(() => {
    if (dialogMode === "configure") {
      if (isShuttleMultiFlow(entity) && entity.variantAxes) {
        const depAxis = entity.variantAxes.find((a) => a.id === "departure")!;
        const retAxis = entity.variantAxes.find((a) => a.id === "return")!;
        const originAxis = entity.variantAxes.find((a) => a.id === "origin")!;
        addToCart(entity, {
          origin:
            selectedByAxis["origin"] ??
            modalVariants["origin"] ??
            originAxis.options[0],
          departure: modalVariants["departure"] ?? depAxis.options[0],
          return: modalVariants["return"] ?? retAxis.options[0],
        });
      } else {
        addToCart(entity, modalVariants);
      }
    } else {
      addToCart(entity, { flow: "exploratory" });
    }
    showToast(TOAST_ADDED_EN);
    setAddFeedbackTick((n) => n + 1);
  }, [addToCart, dialogMode, entity, modalVariants, selectedByAxis, showToast]);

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
      isShuttleMultiFlow(entity) ? (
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
        <div className={styles.modalVariantBlock}>
          {entity.variantAxes.map((axis) => (
            <div key={axis.id}>
              <span>{axis.label}</span>
              <div>
                {axis.options.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() =>
                      setModalVariants((prev) => ({ ...prev, [axis.id]: opt }))
                    }
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ))}
          <p className={styles.overlayPlaceholder}>
            Confirm selections, then add to cart.
          </p>
        </div>
      )
    ) : (
      <p className={styles.overlayPlaceholder}>
        Configure options for this product (placeholder).
      </p>
    );

  return (
    <>
      <EntityCard
        entity={entityForCard}
        title={title}
        price={price}
        ctaLabel={ctaLabel}
        benefits={benefits}
        selectedByAxis={selectedByAxis}
        setSelectedByAxis={setSelectedByAxis}
        quantity={quantity}
        setQuantity={noopSetQuantity}
        quantityVisible={quantityVisible}
        onPrimaryCta={handlePrimaryCta}
        onQuantityIncrement={quantityVisible ? handleQuantityIncrement : undefined}
        onQuantityDecrement={quantityVisible ? handleQuantityDecrement : undefined}
        galleryImages={galleryUrls}
        addFeedbackTick={addFeedbackTick}
      />
      {needsOverlay ? (
        <EntityDialog
          open={dialogOpen}
          onClose={() => setDialogOpen(false)}
          title={entity.name}
          variant={overlayVariant}
          onAddToCart={handleModalAdd}
        >
          {dialogMode === "configure" ? (
            configureModalBody
          ) : (
            <p className={styles.overlayPlaceholder}>
              More information about this option (placeholder).
            </p>
          )}
        </EntityDialog>
      ) : null}
    </>
  );
}
