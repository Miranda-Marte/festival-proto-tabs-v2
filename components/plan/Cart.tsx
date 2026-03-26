"use client";

import { Fragment, useCallback, useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { useCart } from "@/context/CartContext";
import cardStyles from "@/components/figma/EntityCard.module.css";
import planStyles from "./plan.module.css";
import styles from "./cart.module.css";

function CartIconWithPlus() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={28}
      height={28}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M2 3h2l.4 2M4 5h16l-2 9H6L4 5z" />
      <circle cx="9" cy="19" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="17" cy="19" r="1.5" fill="currentColor" stroke="none" />
      <path d="M14 3v4M12 5h4" strokeWidth={1.6} />
    </svg>
  );
}

function CartIconHeader() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={20}
      height={20}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      aria-hidden
    >
      <path d="M2 3h2l.4 2M4 5h16l-2 9H6L4 5z" />
      <circle cx="9" cy="19" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="17" cy="19" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function TrashIconSmall() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={15}
      height={15}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M3 6h18" />
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
      <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <path d="M10 11v6M14 11v6" />
    </svg>
  );
}

function useIsMobileCart() {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 900px)");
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

export type CartMode = "desktop" | "mobile";

interface CartProps {
  className?: string;
  /** desktop = panel en columna; mobile = barra + sheet (renderizar fuera del aside) */
  mode: CartMode;
}

export function Cart({ className, mode }: CartProps) {
  const { cart, removeFromCart, updateQuantity } = useCart();
  const isMobile = useIsMobileCart();
  const [sheetOpen, setSheetOpen] = useState(false);

  const total = useMemo(
    () => cart.reduce((sum, line) => sum + line.price * line.quantity, 0),
    [cart],
  );

  const itemCount = useMemo(
    () => cart.reduce((sum, line) => sum + line.quantity, 0),
    [cart],
  );

  const goToCheckout = useCallback(() => {
    /* Enlazar a checkout real cuando exista */
  }, []);

  const showDesktop = mode === "desktop" && !isMobile;
  const showMobile = mode === "mobile" && isMobile;
  /** Barra flotante móvil solo si hay al menos una línea en el carrito */
  const showMobileBar = showMobile && itemCount > 0;

  const focusEntityOnPlan = useCallback(
    (entityId: string) => {
      const scrollToCard = () => {
        if (typeof document === "undefined") return;
        const el = document.getElementById(`plan-entity-${entityId}`);
        if (!el) return;
        el.scrollIntoView({ behavior: "smooth", block: "center" });
        window.requestAnimationFrame(() => {
          try {
            el.focus({ preventScroll: true });
          } catch {
            /* ignore */
          }
        });
      };
      if (showMobile && sheetOpen) {
        setSheetOpen(false);
        window.setTimeout(scrollToCard, 320);
      } else {
        scrollToCard();
      }
    },
    [showMobile, sheetOpen],
  );

  useEffect(() => {
    setSheetOpen(false);
  }, [isMobile]);

  useEffect(() => {
    if (cart.length === 0) setSheetOpen(false);
  }, [cart.length]);

  useEffect(() => {
    if (!showMobileBar || !sheetOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [showMobileBar, sheetOpen]);

  useEffect(() => {
    if (!showMobileBar || !sheetOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSheetOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [showMobileBar, sheetOpen]);

  const list = (
    <ul className={styles.cartList}>
      {cart.length === 0 ? (
        <li className={styles.cartEmpty}>Cart is empty</li>
      ) : (
        cart.map((line) => {
          const lineTotal = line.price * line.quantity;
          const qtyOne = line.quantity === 1;

          return (
            <li key={line.id} className={styles.ticketCard}>
              <div
                className={styles.ticketInfo}
                role="button"
                tabIndex={0}
                onClick={() => focusEntityOnPlan(line.entityId)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    focusEntityOnPlan(line.entityId);
                  }
                }}
                aria-label={`View ${line.name} on the plan`}
              >
                <div className={styles.ticketInfoTop}>
                  <span className={styles.ticketName}>{line.name}</span>
                </div>
                {line.selectedVariants &&
                  Object.keys(line.selectedVariants).length > 0 && (
                    <p className={styles.ticketVariants}>
                      {Object.entries(line.selectedVariants)
                        .map(([k, v]) => `${k}: ${v}`)
                        .join(" · ")}
                    </p>
                  )}
                <div className={styles.ticketPriceBlock}>
                  {line.quantity > 1 ? (
                    <>
                      <span className={styles.ticketQtyLine}>
                        {line.quantity} × {line.price.toFixed(2)} €
                      </span>
                      <span className={styles.ticketLineTotal}>
                        {lineTotal.toFixed(2)} €
                      </span>
                    </>
                  ) : (
                    <span className={styles.ticketLineTotal}>
                      {lineTotal.toFixed(2)} €
                    </span>
                  )}
                </div>
              </div>

              <div className={styles.ticketStub}>
                <div className={styles.cartQtyTheme}>
                  <div className={cardStyles.qty}>
                    <button
                      type="button"
                      className={
                        qtyOne
                          ? `${cardStyles.qtyBtnMinus} ${styles.ticketTrashBtn}`
                          : cardStyles.qtyBtnMinus
                      }
                      aria-label={
                        qtyOne ? "Remove from cart" : "Decrease quantity"
                      }
                      onClick={() =>
                        qtyOne
                          ? removeFromCart(line.id)
                          : updateQuantity(line.id, -1)
                      }
                    >
                      {qtyOne ? <TrashIconSmall /> : "−"}
                    </button>
                    <span className={cardStyles.qtyValue}>{line.quantity}</span>
                    <button
                      type="button"
                      className={cardStyles.qtyBtnPlus}
                      aria-label="Increase quantity"
                      onClick={() => updateQuantity(line.id, 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            </li>
          );
        })
      )}
    </ul>
  );

  const summaryFooter =
    cart.length > 0 ? (
      <div className={styles.cartSummary}>
        <span className={styles.cartSummaryItems}>
          {itemCount} {itemCount === 1 ? "item" : "items"}
        </span>
        <span className={styles.cartSummaryTotal}>{total.toFixed(2)} €</span>
      </div>
    ) : null;

  const desktopCheckout =
    cart.length > 0 ? (
      <div className={styles.cartDesktopCheckout}>
        <button
          type="button"
          className={styles.cartDesktopCheckoutBtn}
          onClick={goToCheckout}
        >
          Go to checkout
        </button>
      </div>
    ) : null;

  const cartHeader = (
    <div className={styles.cartHeader}>
      <div className={styles.cartHeaderTitleRow}>
        <span className={styles.cartHeaderIcon}>
          <CartIconHeader />
        </span>
        <h2 className={styles.cartTitle}>Your Cart</h2>
      </div>
    </div>
  );

  const panelBody = (
    <>
      {list}
      {summaryFooter}
      {desktopCheckout}
    </>
  );

  const mobileSheet =
    showMobileBar && sheetOpen ? (
      createPortal(
        <div
          className={`${planStyles.overlayRoot} ${planStyles.overlayRootSheet}`}
          role="presentation"
        >
          <div
            className={planStyles.overlayBackdrop}
            onClick={() => setSheetOpen(false)}
            aria-hidden
          />
          <div
            className={`${planStyles.overlayPanel} ${planStyles.overlaySheet}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-sheet-title"
            onClick={(e) => e.stopPropagation()}
            onMouseDown={(e) => e.stopPropagation()}
          >
            <div className={planStyles.overlayHeader}>
              <span className={planStyles.overlayHeaderSpacer} aria-hidden />
              <h2 id="cart-sheet-title" className={planStyles.overlayTitle}>
                Your Cart
              </h2>
              <button
                type="button"
                className={planStyles.overlayClose}
                onClick={() => setSheetOpen(false)}
                aria-label="Close cart"
              >
                ×
              </button>
            </div>
            <div
              className={`${planStyles.overlayBody} ${styles.cartSheetBody}`}
            >
              {panelBody}
            </div>
          </div>
        </div>,
        document.body,
      )
    ) : null;

  if (showDesktop && itemCount > 0) {
    return (
      <div
        className={[styles.cartPanel, className].filter(Boolean).join(" ")}
        role="complementary"
        aria-label="Shopping cart"
      >
        {cartHeader}
        {panelBody}
      </div>
    );
  }

  if (showMobileBar) {
    return (
      <Fragment>
        {mobileSheet}
        <div
          className={`${styles.mobileCheckoutBar} ${styles.mobileCheckoutBarReveal}`}
          role="region"
          aria-label="Checkout"
        >
          <button
            type="button"
            className={styles.mobileCartOpenBtn}
            onClick={() => setSheetOpen(true)}
            aria-label={
              sheetOpen
                ? "Shopping cart"
                : `Open shopping cart, total ${total.toFixed(2)} €`
            }
          >
            <span className={styles.mobileCartOpenBtnInner}>
              <span className={styles.mobileCartIconWrap}>
                <span className={styles.mobileCartIcon}>
                  <CartIconWithPlus />
                </span>
                {itemCount > 0 ? (
                  <span className={styles.mobileCartBadge}>{itemCount}</span>
                ) : null}
              </span>
              {!sheetOpen && itemCount > 0 ? (
                <span className={styles.mobileCartTotalMini}>
                  {total.toFixed(2)} €
                </span>
              ) : null}
            </span>
          </button>
          <button
            type="button"
            className={styles.mobileCheckoutBtn}
            disabled={cart.length === 0}
            onClick={goToCheckout}
          >
            Go to checkout
          </button>
        </div>
      </Fragment>
    );
  }

  return null;
}
