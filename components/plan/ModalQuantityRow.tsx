"use client";

import cardStyles from "@/components/figma/EntityCard.module.css";
import styles from "./plan.module.css";

type Props = {
  quantity: number;
  onDecrement: () => void;
  onIncrement: () => void;
};

export function ModalQuantityRow({
  quantity,
  onDecrement,
  onIncrement,
}: Props) {
  return (
    <div className={`${styles.modalQuantityRow} ${cardStyles.cardDesignTokens}`}>
      <span className={styles.modalSubsectionHeading}>Quantity</span>
      <div className={cardStyles.qty}>
        <button
          type="button"
          className={cardStyles.qtyBtnMinus}
          aria-label="Decrease quantity"
          disabled={quantity <= 1}
          onClick={onDecrement}
        >
          <svg
            className={cardStyles.qtyMinusIcon}
            viewBox="0 0 24 24"
            width={14}
            height={14}
            aria-hidden
          >
            <rect
              x={5}
              y={11}
              width={14}
              height={2}
              rx={0.5}
              fill="currentColor"
            />
          </svg>
        </button>
        <span className={cardStyles.qtyValue}>{quantity}</span>
        <button
          type="button"
          className={cardStyles.qtyBtnPlus}
          aria-label="Increase quantity"
          onClick={onIncrement}
        >
          +
        </button>
      </div>
    </div>
  );
}
