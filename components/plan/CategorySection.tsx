"use client";

import { useMemo, useState } from "react";
import type { PlanCategory } from "@/data/types";
import styles from "./plan.module.css";
import { EntityCardWrapper } from "./EntityCardWrapper";
import { GroupCarousel } from "./GroupCarousel";

interface CategorySectionProps {
  category: PlanCategory;
}

export function CategorySection({ category }: CategorySectionProps) {
  const groups = category.groups;
  const [selectedGroupId, setSelectedGroupId] = useState<string>(
    () => groups[0]?.id ?? "",
  );

  const activeGroup = useMemo(
    () => groups.find((g) => g.id === selectedGroupId) ?? groups[0],
    [groups, selectedGroupId],
  );

  if (groups.length === 0) {
    return (
      <section id={category.id} className={styles.categorySection} />
    );
  }

  const showGroupChips = groups.length > 1;

  return (
    <section id={category.id} className={styles.categorySection}>
      {showGroupChips ? (
        <div
          className={styles.groupChipsWrap}
          role="group"
          aria-label={`${category.title} filters`}
        >
          <div className={styles.groupChipsScroll}>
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
                  onClick={() => setSelectedGroupId(group.id)}
                >
                  {group.title}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      {activeGroup ? (
        <div className={styles.groupBlock}>
          <GroupCarousel
            key={activeGroup.id}
            itemCount={activeGroup.entities.length}
            ariaLabel={activeGroup.title}
          >
            {activeGroup.entities.map((entity) => (
              <EntityCardWrapper key={entity.id} entity={entity} />
            ))}
          </GroupCarousel>
        </div>
      ) : null}
    </section>
  );
}
