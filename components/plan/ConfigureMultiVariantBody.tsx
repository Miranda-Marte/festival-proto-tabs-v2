"use client";

import type { Dispatch, SetStateAction } from "react";
import type { EntityVariantAxis } from "@/data/types";
import cardStyles from "@/components/figma/EntityCard.module.css";

type Props = {
  axes: EntityVariantAxis[];
  modalVariants: Record<string, string>;
  setModalVariants: Dispatch<SetStateAction<Record<string, string>>>;
};

export function ConfigureMultiVariantBody({
  axes,
  modalVariants,
  setModalVariants,
}: Props) {
  return (
    <div className={cardStyles.cardDesignTokens}>
      <div className={cardStyles.variantStack}>
        {axes.map((axis) => (
          <div key={axis.id} className={cardStyles.axis}>
            <span className={cardStyles.axisLabel}>{axis.label}</span>
            <div
              className={
                axis.options.length > 6
                  ? `${cardStyles.selectionGroup} ${cardStyles.selectionGroupDense}`
                  : cardStyles.selectionGroup
              }
              role="group"
              aria-label={axis.label}
            >
              {axis.options.map((opt) => {
                const current =
                  modalVariants[axis.id] ?? axis.options[0] ?? "";
                const selected = current === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    className={
                      selected
                        ? `${cardStyles.pill} ${cardStyles.pillSelected}`
                        : cardStyles.pill
                    }
                    aria-pressed={selected}
                    onClick={() =>
                      setModalVariants((prev) => ({
                        ...prev,
                        [axis.id]: opt,
                      }))
                    }
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
