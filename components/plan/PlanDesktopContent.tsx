"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { PlanCategory } from "@/data/types";
import { useCart } from "@/context/CartContext";
import { FestivalGallery } from "@/components/festival/FestivalGallery";
import cartStyles from "./cart.module.css";
import { Cart } from "./Cart";
import { CategorySection } from "./CategorySection";
import styles from "./plan.module.css";
import { Tabs } from "./Tabs";

function getHashId(): string {
  if (typeof window === "undefined") return "";
  return window.location.hash.replace(/^#/, "");
}

interface PlanDesktopContentProps {
  categories: PlanCategory[];
}

/**
 * Bloque desktop: título + tabs + columna principal + carrito.
 * Todo en un solo componente cliente para que el grid de `.planDesktopShell`
 * tenga hijos DOM predecibles (sin fragmentos entre el servidor y el cliente).
 */
export function PlanDesktopContent({ categories }: PlanDesktopContentProps) {
  const { cart } = useCart();
  const hasCartItems = cart.length > 0;

  const firstId = categories[0]?.id ?? "";
  const [activeId, setActiveId] = useState(firstId);

  /** Evita que un nuevo array `categories` en cada render reactive el sync y pise el tab activo. */
  const categoriesRef = useRef(categories);
  categoriesRef.current = categories;

  const activeCategory =
    categories.find((c) => c.id === activeId) ?? categories[0];

  const applyHash = useCallback((id: string) => {
    try {
      window.history.replaceState(
        null,
        "",
        `${window.location.pathname}${window.location.search}#${id}`,
      );
    } catch {
      /* browser policies */
    }
  }, []);

  const handleSelect = useCallback(
    (id: string) => {
      setActiveId(id);
      applyHash(id);
    },
    [applyHash],
  );

  useEffect(() => {
    const syncFromHash = () => {
      const h = getHashId();
      const cats = categoriesRef.current;
      if (h && cats.some((c) => c.id === h)) {
        setActiveId(h);
      } else {
        setActiveId(cats[0]?.id ?? "");
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  /** Recoloca toasts / layout cuando aparece o desaparece la columna del carrito (portal #desktop-toast-portal-root). */
  useEffect(() => {
    if (typeof window === "undefined") return;
    window.dispatchEvent(new Event("resize"));
  }, [hasCartItems]);

  return (
    <div
      className={styles.planDesktopShell}
      data-has-cart={hasCartItems ? "true" : "false"}
    >
      <div className={styles.planHeroSlot}>
        <FestivalGallery />
      </div>
      <h1 className={`${styles.eventTitle} ${styles.planTitleSlot}`}>
        Awakenings Festival
        <br />
        2026
      </h1>
      <div className={styles.planTabsSlot} data-sticky-tabs>
        <div className={styles.stickyTabsBar}>
          <Tabs
            categories={categories}
            activeId={activeId}
            onSelect={handleSelect}
          />
        </div>
      </div>
      <div className={styles.planMainShell}>
        <div className={styles.planMainColumn}>
          <div className={styles.planContentColumn}>
            {activeCategory ? (
              <CategorySection key={activeCategory.id} category={activeCategory} />
            ) : null}
          </div>
          <Cart mode="mobile" />
        </div>
      </div>
      {hasCartItems ? (
        <aside className={styles.planCartColumn}>
          <div className={styles.cartPanelReveal}>
            <Cart mode="desktop" className={cartStyles.cartPanelFloat} />
          </div>
          <div id="desktop-toast-portal-root" className={styles.planDesktopToastHost} />
        </aside>
      ) : null}
    </div>
  );
}
