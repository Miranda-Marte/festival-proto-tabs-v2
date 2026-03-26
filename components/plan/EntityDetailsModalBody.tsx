"use client";

import Image from "next/image";
import type { Dispatch, SetStateAction } from "react";
import type { EntityVariantAxis, PlanEntity } from "@/data/types";
import cardStyles from "@/components/figma/EntityCard.module.css";
import styles from "./plan.module.css";

type Props = {
  entity: PlanEntity;
  /** Visible product title (matches card). */
  title: string;
  description: string;
  /** Full benefits / what’s included (from package lines or editorial copy). */
  benefitsList: string[];
  importantInfo: string[];
  imageUrl: string | null;
  variants: EntityVariantAxis[];
  selectedByAxis: Record<string, string>;
  setSelectedByAxis: Dispatch<SetStateAction<Record<string, string>>>;
};

export function EntityDetailsModalBody({
  entity,
  title,
  description,
  benefitsList,
  importantInfo,
  imageUrl,
  variants,
  selectedByAxis,
  setSelectedByAxis,
}: Props) {
  const showVariants =
    entity.type === "configurable_single" && variants.length > 0;

  const originAxis =
    entity.type === "configurable_single"
      ? variants.find((a) => a.id === "origin")
      : undefined;

  return (
    <div
      className={`${styles.detailsModalRoot} ${cardStyles.cardDesignTokens}`}
    >
      <h2 className={styles.detailsModalTitle}>{title}</h2>

      {imageUrl ? (
        <div className={styles.detailsModalHero}>
          <Image
            className={styles.detailsModalImage}
            src={imageUrl}
            alt=""
            fill
            sizes="(max-width: 1100px) 96vw, 1000px"
          />
        </div>
      ) : null}

      <p className={styles.detailsModalLead}>{description}</p>

      {benefitsList.length > 0 ? (
        <section className={styles.detailsModalSection} aria-labelledby="details-benefits-heading">
          <h3 id="details-benefits-heading" className={styles.modalSubsectionHeading}>
            What&apos;s included
          </h3>
          <ul className={styles.detailsModalFeatures}>
            {benefitsList.map((f, i) => (
              <li key={i}>{f}</li>
            ))}
          </ul>
        </section>
      ) : null}

      {importantInfo.length > 0 ? (
        <section className={styles.detailsModalSection} aria-labelledby="details-important-heading">
          <h3 id="details-important-heading" className={styles.modalSubsectionHeading}>
            Important info
          </h3>
          <ul className={styles.detailsModalImportant}>
            {importantInfo.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>
        </section>
      ) : null}

      {originAxis ? (
        <div className={cardStyles.originField}>
          <label
            className={cardStyles.originLabel}
            htmlFor={`origin-details-${entity.id}`}
          >
            {originAxis.label}
          </label>
          <select
            id={`origin-details-${entity.id}`}
            className={cardStyles.originSelect}
            value={
              selectedByAxis[originAxis.id] ?? originAxis.options[0] ?? ""
            }
            onChange={(e) =>
              setSelectedByAxis((prev) => ({
                ...prev,
                [originAxis.id]: e.target.value,
              }))
            }
          >
            {originAxis.options.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      ) : null}

      {showVariants ? (
        <div className={cardStyles.variantStack}>
          {variants.map((axis) => (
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
                {axis.options.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    className={
                      selectedByAxis[axis.id] === opt
                        ? `${cardStyles.pill} ${cardStyles.pillSelected}`
                        : cardStyles.pill
                    }
                    aria-pressed={selectedByAxis[axis.id] === opt}
                    onClick={() =>
                      setSelectedByAxis((prev) => ({
                        ...prev,
                        [axis.id]: opt,
                      }))
                    }
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
