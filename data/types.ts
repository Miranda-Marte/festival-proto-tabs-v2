/**
 * Festival Plan data model — categories → groups → entities.
 */

export type EntityType =
  | "simple"
  | "configurable_single"
  | "configurable_multi"
  | "composite"
  | "exploratory";

/** Listing card promo tag style (see `resolveListingTagTone` in entityCardContent). */
export type ListingTagTone = "selling_fast" | "limited" | "sold_out";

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
  /** Optional 1–2 short lines for card preview bullets (listing only; details modal uses editorial copy). */
  cardPreviewBullets?: string[];
  /** Small label on the listing card image (top-left); not shown in modals. */
  listingTag?: string;
  /** Visual tone for listing tag (optional; inferred from `listingTag` when omitted). */
  listingTagTone?: ListingTagTone;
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

export type PlanCategoryContentMode = "plan" | "overview";

export interface PlanCategory {
  id: string;
  title: string;
  groups: PlanGroup[];
  /** `overview` = editorial tab (no product groups). Defaults to `plan`. */
  contentMode?: PlanCategoryContentMode;
}
