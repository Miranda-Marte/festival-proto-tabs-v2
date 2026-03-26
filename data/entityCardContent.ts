import type { EntityVariantAxis, ListingTagTone, PlanEntity } from "./types";

/**
 * Línea de producto inferida por id (sin tocar el modelo): define si hay foto en card.
 */
export type EntityVisualLine =
  | "tickets"
  | "transport"
  | "parking"
  | "lockers"
  | "camping"
  | "hotels"
  | "apparel"
  | "other";

/** Regular + Premium festival ticket SKUs: no hero / gallery on cards or details modal. */
const ENTITY_IDS_NO_CARD_MEDIA_TICKETS = new Set<string>([
  "ticket-friday",
  "ticket-saturday",
  "ticket-sunday",
  "ticket-3day",
  "ticket-vip-deck-day",
  "ticket-vip-weekend",
]);

export function getEntityVisualLine(entityId: string): EntityVisualLine {
  if (entityId.startsWith("ticket-")) return "tickets";
  if (entityId.startsWith("trans-")) return "transport";
  if (entityId.startsWith("park-")) return "parking";
  if (entityId.startsWith("locker-")) return "lockers";
  if (entityId.startsWith("camp-")) return "camping";
  if (entityId.startsWith("hotel-")) return "hotels";
  if (entityId.startsWith("merch-")) return "apparel";
  return "other";
}

/** Imagen en card: camping, hoteles, apparel (y bundles camp-* / hotel-*); no tickets, bus, parking, lockers. */
export function shouldShowEntityCardImageByLine(entityId: string): boolean {
  const line = getEntityVisualLine(entityId);
  return (
    line === "camping" || line === "hotels" || line === "apparel"
  );
}

/**
 * Card hero: camping, hotels, apparel; also any SKU with a listing tag (e.g. promo label on image).
 */
export function shouldUseEntityCardMedia(entity: PlanEntity): boolean {
  if (ENTITY_IDS_NO_CARD_MEDIA_TICKETS.has(entity.id)) return false;
  if (shouldShowEntityCardImageByLine(entity.id)) return true;
  return Boolean(entity.listingTag?.trim());
}

/** Maps listing tag copy / optional `listingTagTone` to card styles. */
export function resolveListingTagTone(entity: PlanEntity): ListingTagTone | null {
  if (entity.listingTagTone) return entity.listingTagTone;
  const tag = entity.listingTag?.trim().toUpperCase();
  if (tag === "SELLING FAST") return "selling_fast";
  if (tag === "LIMITED") return "limited";
  if (tag === "SOLD OUT") return "sold_out";
  return null;
}

export function isEntitySoldOutOnCard(entity: PlanEntity): boolean {
  return resolveListingTagTone(entity) === "sold_out";
}

/** Visible label above pill chips on listing cards (“Select …”). */
export function formatChipAxisLabelForCard(axis: EntityVariantAxis): string {
  switch (axis.id) {
    case "weekend":
      return "Select weekend";
    case "size":
      return "Select Size";
    case "wave":
      return "Select wave";
    case "vehicle":
      return "Select vehicle";
    case "valid-day":
      return "Select day";
    default:
      return `Select ${axis.label}`;
  }
}

/** Resumen en una línea para la card del shuttle (origen → salida → regreso). */
export function formatShuttleCardSummary(
  selected: Record<string, string>,
): string {
  const origin = selected["origin"]?.trim() ?? "";
  const dep = selected["departure"]?.trim() ?? "";
  const ret = selected["return"]?.trim() ?? "";
  if (!origin && !dep && !ret) return "";
  const shortOrigin = origin.split(",")[0]?.trim() || origin;
  return [shortOrigin, dep, ret].filter(Boolean).join(" → ");
}

/** Day tickets: artist list as meta, " · " separators, max 2 lines (no duplicate day label). */
export function formatTicketLineupMeta(description: string): string[] {
  const raw = description.trim();
  if (!raw) return [];
  const parts = raw.split(/\s+-\s+/).map((s) => s.trim()).filter(Boolean);
  if (parts.length === 0) return [];
  if (parts.length <= 6) {
    const one = parts.join(" · ");
    return one.length <= 120 ? [one] : splitLineupToTwoLines(parts);
  }
  return splitLineupToTwoLines(parts);
}

function splitLineupToTwoLines(parts: string[]): string[] {
  const mid = Math.ceil(parts.length / 2);
  const a = parts.slice(0, mid).join(" · ");
  const b = parts.slice(mid).join(" · ");
  const lines = [a, b].filter(Boolean);
  return lines.map((line) => (line.length > 115 ? `${line.slice(0, 112)}…` : line));
}

/**
 * Card-level meta lines (dates, summaries, short notes).
 * Does not drive layout — only which strings are passed to the card.
 */
export function buildEntityCardMeta(entity: PlanEntity): string[] {
  if (entity.id === "trans-shuttle") {
    return ["Transport to and from the festival"];
  }

  if (entity.type === "composite") {
    const lines: string[] = [];
    if (entity.date) lines.push(entity.date);
    if (entity.description?.trim()) lines.push(entity.description.trim());
    return lines;
  }

  if (
    entity.type === "configurable_single" &&
    /^ticket-(friday|saturday|sunday)$/.test(entity.id) &&
    entity.description?.trim()
  ) {
    return formatTicketLineupMeta(entity.description);
  }

  if (entity.id.startsWith("park-")) {
    return ["Parking access for selected day"];
  }

  if (entity.id.startsWith("locker-")) {
    return ["Secure storage for your belongings"];
  }

  if (entity.id === "hotel-room-only") {
    return ["Partner room · festival ticket not included"];
  }

  if (entity.type === "configurable_multi" && entity.displaySummary) {
    return ["Configure options in next step"];
  }

  if (entity.date) return [entity.date];

  return [];
}

/** Lineup ya va en meta; no repetir bloque de descripción bajo el título. */
export function shouldSuppressDescriptionForTicketLineup(entity: PlanEntity): boolean {
  return (
    entity.type === "configurable_single" &&
    /^ticket-(friday|saturday|sunday)$/.test(entity.id) &&
    Boolean(entity.description?.trim())
  );
}

/** Camping (SKU camp-*): resaltar eje fin de semana. */
export function shouldPromoteWeekendAxis(entity: PlanEntity): boolean {
  return (
    entity.type === "configurable_single" &&
    entity.id.startsWith("camp-") &&
    (entity.variantAxes?.some((a) => a.id === "weekend") ?? false)
  );
}

/** Benefits shown on configurable_single cards: short lines, up to 3 (e.g. VIP bullets). */
export function filterValuableBenefitsForSingle(
  lines: string[],
): string[] | undefined {
  if (!lines.length) return undefined;
  const trimmed = lines.map((l) => l.trim()).filter(Boolean);
  if (!trimmed.length) return undefined;
  const shortEnough = trimmed.filter((l) => l.length <= 140);
  if (!shortEnough.length) return undefined;
  return shortEnough.slice(0, 3);
}
