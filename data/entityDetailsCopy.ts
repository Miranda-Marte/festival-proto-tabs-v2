import type { PlanEntity } from "@/data/types";

export type EntityDetailsCopy = {
  description: string;
  keyFeatures: string[];
  /** Shown under “Important info” in the details modal (optional per SKU). */
  importantInfo?: string[];
};

const DEFAULT_IMPORTANT_INFO: string[] = [
  "Availability and pricing are confirmed at checkout.",
  "Festival admission and access rules apply unless your package states otherwise.",
  "Bring a valid ID matching the lead booker name where required.",
];

const BY_ID: Record<string, EntityDetailsCopy> = {
  "ticket-friday": {
    description:
      "Single-day access for Friday’s full lineup. Arrive when doors open and move between stages at your own pace.",
    keyFeatures: [
      "Valid only on the printed Friday date",
      "Subject to venue capacity and safety checks",
      "Combine with lockers or transport add-ons separately",
    ],
  },
  "ticket-saturday": {
    description:
      "Saturday-only entry for peak headliners and late-night sets. Ideal if you’re staying locally for one big night.",
    keyFeatures: [
      "Single calendar day — check gates and last entry times",
      "Upgrade paths may be available while inventory lasts",
      "Works with official parking and shuttle bundles where offered",
    ],
  },
  "ticket-sunday": {
    description:
      "Wrap up the weekend with Sunday programming. A lighter schedule option if you’re travelling home the same evening.",
    keyFeatures: [
      "One-day pass for Sunday’s published hours only",
      "Family-friendly areas may vary by slot — see site map",
      "Compatible with partner hotels when booked as a package",
    ],
  },
  "ticket-3day": {
    description:
      "Full-weekend access across Friday–Sunday. Best value if you want the full festival arc without juggling single-day tickets.",
    keyFeatures: [
      "One wristband or credential for the whole weekend window",
      "Re-entry rules follow festival policy at each gate",
      "Bundle with camping or hotels for a smoother stay",
    ],
  },
  "ticket-vip-deck-day": {
    description:
      "Elevated viewing and a calmer base for one day. Step away from the floor between sets without losing the energy of the crowd.",
    keyFeatures: [
      "Dedicated VIP deck or viewing zone for the selected day",
      "Premium bar and faster lanes where listed in the programme",
      "Limited capacity — availability can sell out early",
    ],
  },
  "ticket-vip-weekend": {
    description:
      "Weekend-long VIP access with upgraded amenities across all three days. Built for guests who want comfort without missing headline slots.",
    keyFeatures: [
      "Multi-day VIP lanes and lounge-style areas",
      "Commemorative perks or gifts when included in the tier",
      "Subject to dress code or age rules posted at entry",
    ],
  },
  "camp-bundle-grand": {
    description:
      "A pre-built camping package with gear and pitch essentials so you can focus on the music. Check-in windows apply for vehicle and tent placement.",
    keyFeatures: [
      "Bundled tent or pitch allocation as described at purchase",
      "Power and water points vary by field — map on arrival",
      "Quiet hours and vehicle movement rules enforced overnight",
    ],
  },
  "camp-bundle-comfort": {
    description:
      "Step up from basic camping with more space and shared facilities. A good middle ground between festival energy and a decent night’s sleep.",
    keyFeatures: [
      "Larger pitch or pre-pitched option depending on inventory",
      "Access to upgraded showers or toilets where advertised",
      "Check-out time aligned with Monday morning traffic plans",
    ],
  },
  "camp-safari-tent": {
    description:
      "Pre-set safari-style tent in the premium field. Arrive with bedding or add-ons as offered — no need to haul a full kit from home.",
    keyFeatures: [
      "Assigned plot with security patrols overnight",
      "Vehicle rules differ from general camping — read your voucher",
      "Weather contingencies communicated by SMS or app",
    ],
  },
  "camp-friends-field": {
    description:
      "Group-friendly pitches so your crew can camp together. Name your lead booker so everyone is placed in the same row when possible.",
    keyFeatures: [
      "Best-effort adjacent placement for same booking group",
      "Shared fire and cooking rules apply across the field",
      "Noise curfew after headline end times",
    ],
  },
  "camp-cabin": {
    description:
      "Lockable cabin or hut accommodation steps from the arena. Limited keys — treat it like a hotel room inside the festival fence.",
    keyFeatures: [
      "Bedding packs may be optional extras at checkout",
      "Power outlets not guaranteed in every unit — bring a pack",
      "Cleaning deposit or damage waiver may apply on site",
    ],
  },
  "camp-comfort-lodge": {
    description:
      "Lodge blocks with shared lounges and better showers. A social upgrade over a bare tent without leaving the campsite.",
    keyFeatures: [
      "Keycard or wristband access to lodge-only areas",
      "Shared kitchenettes where listed on the floor plan",
      "Bag storage options may be available near reception",
    ],
  },
  "camp-glamping-pod": {
    description:
      "Compact glamping pods with insulation and lighting. Perfect if you want structure and a real mattress after long days on foot.",
    keyFeatures: [
      "Pod size fits two adults unless stated otherwise",
      "No smoking or cooking inside the unit",
      "Check-in queue can spike — arrive off-peak if you can",
    ],
  },
  "trans-shuttle": {
    description:
      "Official shuttle between the city hub and festival gates. Pick departure and return windows that match your ticket day and after-parties.",
    keyFeatures: [
      "Reserved seat on the selected outbound and return legs",
      "Luggage limits apply — large bags may need a separate ticket",
      "Delays possible in peak traffic — allow buffer before your slot",
    ],
  },
  "park-day": {
    description:
      "Single-day parking close to pedestrian entry. Scan your plate or voucher at the lane shown on your confirmation email.",
    keyFeatures: [
      "Valid only for the day printed on the pass",
      "No overnight stay unless you buy a weekend product",
      "EV bays limited — first come, first served where marked",
    ],
  },
  "park-weekend": {
    description:
      "Park once for the whole weekend and leave your car until Monday. Ideal for campers who drive in with gear.",
    keyFeatures: [
      "In-and-out rules follow signage — not all lots allow returns",
      "Height and width limits for oversized vehicles",
      "Companion drop-off zones may be separate from the lot",
    ],
  },
  "hotel-2n-combo": {
    description:
      "Two-night stay bundled with festival entry. Room category and breakfast follow the partner hotel’s published package.",
    keyFeatures: [
      "Check-in/out times set by the hotel — ID required",
      "Festival tickets delivered or collected per confirmation",
      "City tax or resort fees may be extra at the desk",
    ],
    importantInfo: [
      "Package is subject to hotel inventory — room category may change to an equivalent.",
      "Ticket delivery method is stated on your confirmation email.",
      "Non-refundable elements may apply; read the offer terms before paying.",
    ],
  },
  "hotel-3n-combo": {
    description:
      "Three-night package for a full long weekend. Arrive Thursday or Friday depending on the rate you select at booking.",
    keyFeatures: [
      "Flexible room types while stock lasts",
      "Shuttle stop may be walking distance — verify on the map",
      "Cancellation policy is stricter than day tickets",
    ],
    importantInfo: [
      "Arrival day must match the rate you select — late changes may incur fees.",
      "Festival lineup and times are published separately by the organiser.",
      "Travel insurance is not included — add your own if needed.",
    ],
  },
  "hotel-room-only": {
    description:
      "Partner hotel room without bundled tickets. Use this when you already have entry and only need a bed nearby.",
    keyFeatures: [
      "Room-only inventory — festival access sold separately",
      "Breakfast and parking are add-ons where available",
      "Dynamic pricing — your quote locks at payment",
    ],
  },
  "locker-friday": {
    description:
      "Rent a locker for Friday’s programme. Stash layers, chargers, and merch so you can move light on the floor.",
    keyFeatures: [
      "One-day rental — empty by published closing time",
      "PIN or RFID access — don’t share your code",
      "Limited size — oversized bags may be refused",
    ],
  },
  "locker-weekend": {
    description:
      "Keep one locker all weekend. Same PIN all three days — note the nightly clear-out rules for high-value items.",
    keyFeatures: [
      "Multi-day access during official festival hours",
      "Insurance for contents not included",
      "Renewal or extension not guaranteed if sold out",
    ],
  },
  "merch-hoodie": {
    description:
      "Official heavyweight hoodie with festival artwork. Unisex sizing — check the chart before you order for pickup or shipping.",
    keyFeatures: [
      "Limited drop — designs may not be restocked",
      "Machine wash cold to preserve print",
      "Pick up at merch booths or courier per checkout option",
    ],
  },
  "merch-tee": {
    description:
      "Soft cotton tee with front and back graphics. A wearable souvenir that pairs with any day ticket or VIP tier.",
    keyFeatures: [
      "True-to-size fit — size up for an oversized look",
      "OEKO-TEX or organic blend where labelled on the hang tag",
      "Exchange only at festival booths while stock allows",
    ],
  },
};

function defaultCopy(entity: PlanEntity): EntityDetailsCopy {
  return {
    description: `${entity.name} is part of the official festival catalogue. Review options on the card, then add to cart when you’re ready — pricing is confirmed at checkout.`,
    keyFeatures: [
      "Official festival product",
      "Selections stay in sync between card and this view",
      "Add to cart applies your current variant choices",
    ],
  };
}

export function getEntityDetailsCopy(entity: PlanEntity): EntityDetailsCopy {
  const row = BY_ID[entity.id] ?? defaultCopy(entity);
  return {
    ...row,
    importantInfo: row.importantInfo ?? DEFAULT_IMPORTANT_INFO,
  };
}
