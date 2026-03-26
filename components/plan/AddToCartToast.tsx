"use client";

import type { AnimationEventHandler } from "react";
import styles from "./addToCartToast.module.css";

function BellIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={18}
      height={18}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6V11c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2zm-2 1H8v-6c0-2.48 1.51-4.5 4-4.5s4 2.02 4 4.5v6z" />
    </svg>
  );
}

type AddToCartToastProps = {
  message: string;
  exiting: boolean;
  /** Desktop: bajo el carrito; animación entra/sale por la derecha en la columna */
  docked?: boolean;
  /** Inicia animación de salida (derecha); el padre quita el nodo al terminar */
  onRequestDismiss: () => void;
  onExitComplete: () => void;
};

export function AddToCartToast({
  message,
  exiting,
  docked = false,
  onRequestDismiss,
  onExitComplete,
}: AddToCartToastProps) {
  const handleAnimationEnd: AnimationEventHandler<HTMLDivElement> = (e) => {
    if (e.target !== e.currentTarget) return;
    if (!exiting) return;
    onExitComplete();
  };

  return (
    <div
      className={[
        styles.toast,
        docked ? styles.toastDocked : "",
        exiting ? styles.toastExiting : "",
      ]
        .filter(Boolean)
        .join(" ")}
      role="status"
      aria-live="polite"
      aria-atomic="true"
      onAnimationEnd={handleAnimationEnd}
    >
      <div className={styles.accent} aria-hidden />
      <div className={styles.body}>
        <span className={styles.iconWrap}>
          <BellIcon />
        </span>
        <p className={styles.message}>{message}</p>
        <button
          type="button"
          className={styles.close}
          onClick={onRequestDismiss}
          aria-label="Dismiss notification"
        >
          ×
        </button>
      </div>
    </div>
  );
}
