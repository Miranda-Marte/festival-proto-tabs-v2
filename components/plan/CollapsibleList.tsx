"use client";

import { useCallback, useId, useState } from "react";
import styles from "./plan.module.css";

type Props = {
  /** Plain-text lines (bullets or amenities). */
  lines: string[];
  seeAllLabel?: string;
  showLessLabel?: string;
  /** Lines visible when collapsed (CSS clamp; ignored if `maxItemsWhenCollapsed` is set). */
  maxLines?: 2 | 3 | 5;
  /** When set, show this many full list items when collapsed, then “See all”. */
  maxItemsWhenCollapsed?: number;
};

export function CollapsibleList({
  lines,
  seeAllLabel = "See all",
  showLessLabel = "Show less",
  maxLines = 2,
  maxItemsWhenCollapsed,
}: Props) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const toggle = useCallback(() => setOpen((v) => !v), []);

  if (lines.length === 0) return null;

  const useItemCap =
    typeof maxItemsWhenCollapsed === "number" && maxItemsWhenCollapsed > 0;

  const needsToggle = useItemCap
    ? lines.length > maxItemsWhenCollapsed
    : lines.length > maxLines;

  const clampClass =
    maxLines === 2
      ? styles.collapsibleListUlClamp2
      : maxLines === 3
        ? styles.collapsibleListUlClamp3
        : styles.collapsibleListUlClamp5;

  const displayLines =
    useItemCap && !open
      ? lines.slice(0, maxItemsWhenCollapsed)
      : lines;

  const listClassName = (() => {
    if (open) return styles.collapsibleListUl;
    if (useItemCap) return styles.collapsibleListUl;
    return `${styles.collapsibleListUl} ${clampClass}`;
  })();

  /** Gradient when collapsed: full list for line-clamp; item-cap only if more items hidden. */
  const showCollapsedGradient =
    !open && (useItemCap ? needsToggle : true);
  const innerCollapsedClass = open
    ? styles.collapsibleListInnerOpen
    : `${styles.collapsibleListInner}${showCollapsedGradient ? ` ${styles.collapsibleListInnerCollapsed}` : ""}`;

  return (
    <div className={styles.collapsibleList}>
      <div className={innerCollapsedClass} id={id}>
        <ul className={listClassName}>
          {displayLines.map((line, i) => (
            <li key={i} className={styles.collapsibleListLi}>
              {line}
            </li>
          ))}
        </ul>
      </div>
      {needsToggle || open ? (
        <button
          type="button"
          className={styles.collapsibleListToggle}
          onClick={toggle}
          aria-expanded={open}
          aria-controls={id}
        >
          <span>{open ? showLessLabel : seeAllLabel}</span>
          <span
            className={
              open
                ? styles.collapsibleListChevronUp
                : styles.collapsibleListChevronDown
            }
            aria-hidden
          />
        </button>
      ) : null}
    </div>
  );
}
