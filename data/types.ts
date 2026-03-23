/**
 * Festival Plan data model — categories → groups → entities.
 */

export type EntityType =
  | "simple"
  | "configurable_single"
  | "configurable_multi"
  | "composite"
  | "exploratory";

/** One configurable dimension (e.g. wave, size, weekend). */
export interface EntityVariantAxis {
  id: string;
  label: string;
  options: string[];
}

export interface PlanEntity {
  id: string;
  name: string;
  price: number;
  type: EntityType;
  /** Configuration dimensions for this SKU (omit when not applicable). */
  variantAxes?: EntityVariantAxis[];
  /** For composite bundles — line items included in the offer. */
  includedItems?: string[];
  /** Short copy shown on the card (e.g. day ticket blurb). */
  description?: string;
  /** Single calendar day for day tickets / scheduling (omit when N/A). */
  date?: string;
  /** Product codes this SKU depends on (e.g. festival entry for add-ons). */
  requires?: string[];
  /** How price is resolved (e.g. partner inventory). */
  pricingMode?: "dynamic";
  /** Prefer a compact summary row in configure UI (e.g. multi-axis transport). */
  displaySummary?: boolean;
}

export interface PlanGroup {
  id: string;
  title: string;
  entities: PlanEntity[];
}

export interface PlanCategory {
  id: string;
  title: string;
  groups: PlanGroup[];
}
