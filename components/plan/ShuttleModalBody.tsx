"use client";

import type { EntityVariantAxis } from "@/data/types";
import styles from "./plan.module.css";

type ShuttleModalBodyProps = {
  departureAxis: EntityVariantAxis;
  returnAxis: EntityVariantAxis;
  departure: string;
  returnTime: string;
  onDepartureChange: (value: string) => void;
  onReturnChange: (value: string) => void;
};

export function ShuttleModalBody({
  departureAxis,
  returnAxis,
  departure,
  returnTime,
  onDepartureChange,
  onReturnChange,
}: ShuttleModalBodyProps) {
  return (
    <div className={styles.shuttleModalBody}>
      <section className={styles.modalStepSection} aria-labelledby="shuttle-dep-label">
        <p id="shuttle-dep-label" className={styles.modalStepLabel}>
          {departureAxis.label}
        </p>
        <div className={styles.modalChipScroll}>
          {departureAxis.options.map((opt) => {
            const selected = departure === opt;
            return (
              <button
                key={opt}
                type="button"
                className={
                  selected
                    ? `${styles.modalChip} ${styles.modalChipSelected}`
                    : styles.modalChip
                }
                aria-pressed={selected}
                onClick={() => onDepartureChange(opt)}
              >
                {selected ? (
                  <span className={styles.modalChipTick} aria-hidden>
                    ✓
                  </span>
                ) : null}
                <span className={styles.modalChipText}>{opt}</span>
              </button>
            );
          })}
        </div>
      </section>

      <section className={styles.modalStepSection} aria-labelledby="shuttle-ret-label">
        <p id="shuttle-ret-label" className={styles.modalStepLabel}>
          {returnAxis.label}
        </p>
        <div className={styles.modalChipScroll}>
          {returnAxis.options.map((opt) => {
            const selected = returnTime === opt;
            return (
              <button
                key={opt}
                type="button"
                className={
                  selected
                    ? `${styles.modalChip} ${styles.modalChipSelected}`
                    : styles.modalChip
                }
                aria-pressed={selected}
                onClick={() => onReturnChange(opt)}
              >
                {selected ? (
                  <span className={styles.modalChipTick} aria-hidden>
                    ✓
                  </span>
                ) : null}
                <span className={styles.modalChipText}>{opt}</span>
              </button>
            );
          })}
        </div>
      </section>

      <p className={styles.shuttleModalHint}>
        Confirm selections, then add to cart.
      </p>
    </div>
  );
}
