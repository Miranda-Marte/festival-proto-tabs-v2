"use client";

import type { PlanCategory } from "@/data/types";
import styles from "./plan.module.css";

interface TabsProps {
  categories: PlanCategory[];
  activeId: string;
  onSelect: (categoryId: string) => void;
}

export function Tabs({ categories, activeId, onSelect }: TabsProps) {
  return (
    <nav className={styles.tabsNav} aria-label="Plan categories">
      <div className={styles.tabsBarInner}>
        <div className={styles.tabsScroll}>
          <ul className={styles.tabsList} role="tablist">
            {categories.map((category) => {
              const active = category.id === activeId;
              return (
                <li key={category.id} className={styles.tabsItem} role="none">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={active}
                    id={`plan-tab-${category.id}`}
                    className={
                      active
                        ? `${styles.tabsLink} ${styles.tabsLinkActive}`
                        : styles.tabsLink
                    }
                    onClick={() => onSelect(category.id)}
                  >
                    {category.title}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </nav>
  );
}
