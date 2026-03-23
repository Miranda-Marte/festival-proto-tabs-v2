"use client";

import { useEffect, type ReactNode } from "react";
import { createPortal } from "react-dom";
import styles from "./plan.module.css";

type OverlayVariant = "modal" | "sheet";

interface EntityDialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  variant: OverlayVariant;
  children: ReactNode;
  onAddToCart: () => void;
}

export function EntityDialog({
  open,
  onClose,
  title,
  variant,
  children,
  onAddToCart,
}: EntityDialogProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const rootClass =
    variant === "sheet" ? styles.overlayRootSheet : styles.overlayRootModal;

  const node = (
    <div className={`${styles.overlayRoot} ${rootClass}`} role="presentation">
      <div
        className={styles.overlayBackdrop}
        onClick={onClose}
        aria-hidden
      />
      <div
        className={`${styles.overlayPanel} ${
          variant === "sheet" ? styles.overlaySheet : styles.overlayModal
        }`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="entity-dialog-title"
        onClick={(e) => e.stopPropagation()}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className={styles.overlayHeader}>
          <span className={styles.overlayHeaderSpacer} aria-hidden />
          <h2 id="entity-dialog-title" className={styles.overlayTitle}>
            {title}
          </h2>
          <button
            type="button"
            className={styles.overlayClose}
            onClick={onClose}
            aria-label="Close"
          >
            ×
          </button>
        </div>
        <div className={styles.overlayBody}>{children}</div>
        <div
          className={
            variant === "sheet"
              ? `${styles.overlayFooter} ${styles.overlayFooterSheet}`
              : `${styles.overlayFooter} ${styles.overlayFooterModal}`
          }
        >
          {variant === "modal" ? (
            <button
              type="button"
              className={styles.overlayFooterBtnSecondary}
              onClick={onClose}
            >
              Close
            </button>
          ) : null}
          <button
            type="button"
            className={styles.overlayFooterBtnPrimary}
            onClick={() => {
              onAddToCart();
              onClose();
            }}
          >
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );

  if (typeof document === "undefined") return null;
  return createPortal(node, document.body);
}
