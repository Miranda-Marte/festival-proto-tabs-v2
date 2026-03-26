import type { EntityVariantAxis } from "@/data/types";

/** Explicit display props for plan cards (no raw PlanEntity on the card surface). */
export type EntityCardDisplayProps = {
  title: string;
  price: number;
  meta: string[];
  variants: EntityVariantAxis[];
  benefits: string[];
  dependency?: string;
  ctaType: "configure" | "details" | "add";
};
