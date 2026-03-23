"use client";

import { useEffect, useRef, useState } from "react";
import type { PlanCategory } from "@/data/types";
import styles from "./plan.module.css";

interface TabsProps {
  categories: PlanCategory[];
}

function getHashId(): string {
  if (typeof window === "undefined") return "";
  return window.location.hash.replace(/^#/, "");
}

/** Última categoría cuyo section.top ≤ línea bajo tabs fijas (scroll spy). */
function getActiveIdFromScroll(categories: PlanCategory[]): string {
  const sticky = document.querySelector("[data-sticky-tabs]");
  const line = sticky ? sticky.getBoundingClientRect().bottom : 120;

  let active = categories[0]?.id ?? "";
  for (const c of categories) {
    const el = document.getElementById(c.id);
    if (!el) continue;
    if (el.getBoundingClientRect().top <= line) {
      active = c.id;
    }
  }
  return active;
}

export function Tabs({ categories }: TabsProps) {
  const [activeId, setActiveId] = useState<string>(
    () => categories[0]?.id ?? "",
  );
  const scrollLockRef = useRef(false);

  useEffect(() => {
    let lockTimer: number | undefined;
    const sync = () => {
      const fromHash = getHashId();
      if (fromHash && categories.some((c) => c.id === fromHash)) {
        scrollLockRef.current = true;
        if (lockTimer) clearTimeout(lockTimer);
        setActiveId(fromHash);
        lockTimer = window.setTimeout(() => {
          scrollLockRef.current = false;
        }, 500);
        return;
      }
      scrollLockRef.current = false;
      setActiveId(categories[0]?.id ?? "");
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => {
      window.removeEventListener("hashchange", sync);
      if (lockTimer) clearTimeout(lockTimer);
    };
  }, [categories]);

  useEffect(() => {
    if (typeof window === "undefined" || categories.length === 0) return;

    let raf = 0;

    const updateFromScroll = () => {
      if (scrollLockRef.current) return;
      const next = getActiveIdFromScroll(categories);
      setActiveId((prev) => (prev === next ? prev : next));
      if (next && window.location.hash !== `#${next}`) {
        try {
          window.history.replaceState(
            null,
            "",
            `${window.location.pathname}${window.location.search}#${next}`,
          );
        } catch {
          /* sandbox / políticas del navegador pueden lanzar SecurityError */
        }
      }
    };

    const onScrollOrResize = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(updateFromScroll);
    };

    updateFromScroll();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, [categories]);

  return (
    <nav className={styles.tabsNav} aria-label="Plan categories">
      <div className={styles.tabsBarInner}>
        <div className={styles.tabsScroll}>
          <ul className={styles.tabsList}>
            {categories.map((category) => {
              const active = category.id === activeId;
              return (
                <li key={category.id} className={styles.tabsItem}>
                  <a
                    href={`#${category.id}`}
                    className={
                      active
                        ? `${styles.tabsLink} ${styles.tabsLinkActive}`
                        : styles.tabsLink
                    }
                    aria-current={active ? "page" : undefined}
                  >
                    {category.title}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </nav>
  );
}
