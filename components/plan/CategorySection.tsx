"use client";

import { useMemo, useState } from "react";
import type { PlanCategory } from "@/data/types";
import styles from "./plan.module.css";
import EntityCardAdapter from "@/components/EntityCardAdapter";
import { GroupCarousel } from "./GroupCarousel";
import { OverviewSection } from "./OverviewSection";

interface CategorySectionProps {
  category: PlanCategory;
}

/** Chip "All": un carrusel por grupo, con título (Regular Tickets, Premium, etc.). */
const CHIP_ALL = "__all__";

/** Móvil: al pulsar una pill, alinearla al borde izquierdo del carril horizontal. */
function scrollGroupChipToStart(el: HTMLButtonElement | null) {
  if (!el || typeof window === "undefined") return;
  if (!window.matchMedia("(max-width: 900px)").matches) return;
  el.scrollIntoView({
    inline: "start",
    block: "nearest",
    behavior: "smooth",
  });
}

export function CategorySection({ category }: CategorySectionProps) {
  const groups = category.groups;
  const [selectedGroupId, setSelectedGroupId] = useState<string>(() =>
    groups.length > 1 ? CHIP_ALL : groups[0]?.id ?? "",
  );

  const activeGroup = useMemo(() => {
    if (selectedGroupId === CHIP_ALL) return undefined;
    return groups.find((g) => g.id === selectedGroupId) ?? groups[0];
  }, [groups, selectedGroupId]);

  /* `id` fallback: si `contentMode` no llega en runtime, evita sección vacía con groups: [] */
  if (category.contentMode === "overview" || category.id === "overview") {
    return (
      <section
        id={category.id}
        className={styles.categorySection}
        aria-label={category.title}
      >
        <OverviewSection />
      </section>
    );
  }

  if (groups.length === 0) {
    return (
      <section id={category.id} className={styles.categorySection} />
    );
  }

  const showGroupChips = groups.length > 1;

  return (
    <section
      id={category.id}
      className={styles.categorySection}
      aria-label={category.title}
    >
      {showGroupChips ? (
        <div
          className={styles.groupChipsWrap}
          role="group"
          aria-label={`${category.title} filters`}
        >
          <div className={styles.groupChipsScroll}>
            <button
              type="button"
              className={
                selectedGroupId === CHIP_ALL
                  ? `${styles.groupChip} ${styles.groupChipSelected}`
                  : styles.groupChip
              }
              aria-pressed={selectedGroupId === CHIP_ALL}
              onClick={(e) => {
                setSelectedGroupId(CHIP_ALL);
                scrollGroupChipToStart(e.currentTarget);
              }}
            >
              All
            </button>
            {groups.map((group) => {
              const selected = group.id === selectedGroupId;
              return (
                <button
                  key={group.id}
                  type="button"
                  className={
                    selected
                      ? `${styles.groupChip} ${styles.groupChipSelected}`
                      : styles.groupChip
                  }
                  aria-pressed={selected}
                  onClick={(e) => {
                    setSelectedGroupId(group.id);
                    scrollGroupChipToStart(e.currentTarget);
                  }}
                >
                  {group.title}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      {selectedGroupId === CHIP_ALL && showGroupChips ? (
        <div className={styles.groupStackAll}>
          {groups.map((group) => {
            if (group.entities.length === 0) return null;
            return (
              <div key={group.id} className={styles.groupBlock}>
                <h3 className={styles.groupCarouselTitle}>{group.title}</h3>
                <GroupCarousel
                  mobileGroupLayout="all"
                  itemCount={group.entities.length}
                  ariaLabel={group.title}
                >
                  {group.entities.map((entity) => (
                    <EntityCardAdapter key={entity.id} entity={entity} />
                  ))}
                </GroupCarousel>
              </div>
            );
          })}
        </div>
      ) : activeGroup ? (
        <div className={styles.groupBlock}>
          {showGroupChips ? null : (
            <h3 className={styles.groupCarouselTitle}>{activeGroup.title}</h3>
          )}
          <GroupCarousel
            key={activeGroup.id}
            mobileGroupLayout="filtered"
            itemCount={activeGroup.entities.length}
            ariaLabel={activeGroup.title}
          >
            {activeGroup.entities.map((entity) => (
              <EntityCardAdapter key={entity.id} entity={entity} />
            ))}
          </GroupCarousel>
        </div>
      ) : null}
    </section>
  );
}
