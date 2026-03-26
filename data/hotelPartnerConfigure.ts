/** Room types aligned with variant axis `room` options for hotel-room-only. */
export type PartnerRoomDefinition = {
  /** Must match `variantAxes` option string (e.g. "Single"). */
  roomOption: string;
  title: string;
  shortDescription: string;
  specs: string;
  /** Carousel + fullscreen gallery (first = hero). */
  imageUrls: string[];
};

export const PARTNER_HOTEL_ROOMS: PartnerRoomDefinition[] = [
  {
    roomOption: "Single",
    title: "Single room",
    shortDescription: "Compact and quiet — ideal if you’re travelling solo.",
    specs: "1 bed · 1 guest",
    imageUrls: [
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    roomOption: "Twin",
    title: "Twin room",
    shortDescription: "Two separate beds — share with a friend without sharing a bed.",
    specs: "2 beds · 2 guests",
    imageUrls: [
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    roomOption: "Double",
    title: "Double room",
    shortDescription: "One double bed — best for couples or close friends.",
    specs: "1 double bed · 2 guests",
    imageUrls: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80",
    ],
  },
];

export const PARTNER_HOTEL_AMENITIES: string[] = [
  "Free Wi‑Fi",
  "24h reception",
  "Air conditioning",
  "Daily housekeeping",
  "Luggage storage",
  "Wake-up service",
  "Accessible rooms on request",
  "Laundry (surcharge)",
  "Fitness room",
  "Breakfast buffet (optional)",
  "Parking nearby (surcharge)",
  "Safe deposit box at reception",
];

/** Legacy single line (e.g. screen readers); UI uses tags below. */
export const PARTNER_HOTEL_LOCATION_LINE =
  "2.3 km from festival · 12 min by shuttle";

/** Distance + shuttle as separate tags on hero image. */
export const PARTNER_HOTEL_TAG_DISTANCE = "2.3 km";
export const PARTNER_HOTEL_TAG_SHUTTLE = "12 min by shuttle";

export const PARTNER_HOTEL_RATING_LINE = "⭐ 4.3 (128 reviews)";

/** Street address shown in configure modal (partner property). */
export const PARTNER_HOTEL_ADDRESS_LINE =
  "Calle de la Princesa 40, 28008 Madrid";

/** Opens in a new tab; placeholder coordinates near central Madrid. */
export const PARTNER_HOTEL_MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=Calle+de+la+Princesa+40+Madrid";

/**
 * Total stay price (EUR) from entity base nightly rate, room type, nights, guests.
 * `baseNightlyEur` is the catalog “from” price (e.g. entity.price for Single / night).
 */
export function computeHotelRoomPriceEur(params: {
  roomOption: string;
  nights: number;
  adults: number;
  children: number;
  infants: number;
  baseNightlyEur: number;
}): number {
  const n = Math.max(1, Math.min(99, params.nights));
  const roomMult =
    params.roomOption === "Twin" ? 1.14 : params.roomOption === "Double" ? 1.1 : 1;
  const nightly = params.baseNightlyEur * roomMult;
  const adults = Math.max(1, Math.min(8, Math.floor(params.adults)));
  const children = Math.max(0, Math.min(8, Math.floor(params.children)));
  const infants = Math.max(0, Math.min(4, Math.floor(params.infants)));

  let total = nightly * n;
  if (adults > 1) {
    total *= 1 + 0.06 * (adults - 1);
  }
  total += children * 22 * n;
  total += infants * 10 * n;
  return Math.round(total);
}

export const PARTNER_HOTEL_SHORT_DESCRIPTION =
  "Partner hotel rooms a short ride from the festival site. Rates vary by season — your selection is confirmed at checkout.";

export const PARTNER_HOTEL_CANCELLATION_NOTE = "Free cancellation";
