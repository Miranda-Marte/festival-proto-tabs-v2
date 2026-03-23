import type { EntityVariantAxis, PlanCategory } from "./types";

const WAVE_AXIS: EntityVariantAxis = {
  id: "wave",
  label: "Wave",
  options: ["Early", "Regular", "Final"],
};

const WEEKEND_AXIS: EntityVariantAxis = {
  id: "weekend",
  label: "Weekend",
  options: ["Weekend 1", "Weekend 2"],
};

const LOCKER_SIZE_AXIS: EntityVariantAxis = {
  id: "size",
  label: "Size",
  options: ["M", "L"],
};

const APPAREL_SIZE_AXIS: EntityVariantAxis = {
  id: "size",
  label: "Size",
  options: ["XS", "S", "M", "L", "XL", "XXL"],
};

/**
 * Awakenings-style festival plan — Category → Group → Entity.
 * Variants and includedItems describe configuration / bundle contents only (UI unchanged).
 */
export const categories: PlanCategory[] = [
  {
    id: "tickets",
    title: "Festival Tickets",
    groups: [
      {
        id: "regular",
        title: "Regular Tickets",
        entities: [
          {
            id: "ticket-friday",
            name: "Friday Ticket",
            price: 89,
            type: "configurable_single",
            variantAxes: [WAVE_AXIS],
            date: "Friday",
            description:
              "Amelie Lens - DJ Gigola x Funk Tribu - East End Dubs x Vintage Culture - Adrián Mills - Marrøn - DJ Rush - Speedy J - Pegassi - Cloudy - Wade - Gordo & many more",
          },
          {
            id: "ticket-saturday",
            name: "Saturday Ticket",
            price: 95,
            type: "configurable_single",
            variantAxes: [WAVE_AXIS],
            date: "Saturday",
            description:
              "Adam Beyer - Joseph Capriati - Kettama - Josh Baker - Max Dean x Prospa - DJ Heartstring - FJAAK - Rødhåd - Dax J - Azyr - Nico Moreno - Stephan Bodzin (live) & many more",
          },
          {
            id: "ticket-sunday",
            name: "Sunday Ticket",
            price: 85,
            type: "configurable_single",
            variantAxes: [WAVE_AXIS],
            date: "Sunday",
            description:
              "Charlotte de Witte - Adriatique - Richie Hawtin - Mau P - Franky Rizardo - Marco Carola - Chlär x Yanamaste - Freddy K - Ben Klock - 999999999 - Pan-Pot & many more",
          },
          {
            id: "ticket-3day",
            name: "3-Day Festival Ticket",
            price: 239,
            type: "configurable_single",
            variantAxes: [WAVE_AXIS],
          },
        ],
      },
      {
        id: "premium",
        title: "Premium Tickets",
        entities: [
          {
            id: "ticket-vip-deck-day",
            name: "VIP Deck — day ticket",
            price: 175,
            type: "configurable_single",
            variantAxes: [WAVE_AXIS],
          },
          {
            id: "ticket-vip-weekend",
            name: "VIP Deck — full weekend",
            price: 399,
            type: "configurable_single",
            variantAxes: [WAVE_AXIS],
          },
        ],
      },
    ],
  },
  {
    id: "camping",
    title: "Camping",
    groups: [
      {
        id: "camping-bundles",
        title: "Camping Tickets (bundles)",
        entities: [
          {
            id: "camp-bundle-grand",
            name: "Grand Camping Ticket incl Festival",
            price: 189,
            type: "composite",
            requires: ["festival_ticket"],
            includedItems: [
              "Matching festival ticket (wave selected at checkout)",
              "Grand Camping site access",
              "Sanitary block access",
              "Showers (shared)",
            ],
          },
          {
            id: "camp-bundle-comfort",
            name: "Comfort Camping Ticket incl Festival",
            price: 269,
            type: "composite",
            requires: ["festival_ticket"],
            includedItems: [
              "Matching festival ticket (wave selected at checkout)",
              "Comfort Camping site access",
              "Premium sanitary facilities",
              "Quiet-zone camping",
            ],
          },
        ],
      },
      {
        id: "grand-camping",
        title: "Grand Camping",
        entities: [
          {
            id: "camp-safari-tent",
            name: "Safari Tent",
            price: 420,
            type: "configurable_single",
            variantAxes: [WEEKEND_AXIS],
          },
          {
            id: "camp-friends-field",
            name: "Friends Field",
            price: 315,
            type: "configurable_single",
            variantAxes: [WEEKEND_AXIS],
          },
          {
            id: "camp-cabin",
            name: "Cabins",
            price: 385,
            type: "configurable_single",
            variantAxes: [WEEKEND_AXIS],
          },
        ],
      },
      {
        id: "comfort-camping",
        title: "Comfort Camping",
        entities: [
          {
            id: "camp-comfort-lodge",
            name: "Comfort Lodge tent",
            price: 210,
            type: "configurable_single",
            variantAxes: [WEEKEND_AXIS],
          },
          {
            id: "camp-glamping-pod",
            name: "Glamping pod (2p)",
            price: 295,
            type: "configurable_single",
            variantAxes: [WEEKEND_AXIS],
          },
        ],
      },
    ],
  },
  {
    id: "transport",
    title: "Travel & Parking",
    groups: [
      {
        id: "transportation",
        title: "Transportation",
        entities: [
          {
            id: "trans-shuttle",
            name: "Shuttle Bus",
            price: 24,
            type: "configurable_multi",
            displaySummary: true,
            variantAxes: [
              {
                id: "origin",
                label: "Origin",
                options: [
                  "Amsterdam Centraal",
                  "Utrecht Centraal",
                  "Eindhoven Centraal",
                  "Schiphol Airport",
                  "Brussels Midi",
                ],
              },
              {
                id: "departure",
                label: "Departure",
                options: [
                  "Fri 10:00",
                  "Fri 14:00",
                  "Fri 18:00",
                  "Sat 09:00",
                  "Sat 13:00",
                ],
              },
              {
                id: "return",
                label: "Return",
                options: [
                  "Sun 20:00",
                  "Sun 23:30",
                  "Mon 01:00",
                  "Mon 09:00",
                ],
              },
            ],
          },
        ],
      },
      {
        id: "parking",
        title: "Parking",
        entities: [
          {
            id: "park-day",
            name: "Day Parking",
            price: 22,
            type: "configurable_single",
            variantAxes: [
              {
                id: "valid-day",
                label: "Valid day",
                options: ["Friday", "Saturday", "Sunday"],
              },
            ],
          },
          {
            id: "park-weekend",
            name: "Weekend Parking",
            price: 48,
            type: "configurable_single",
            variantAxes: [
              {
                id: "vehicle",
                label: "Vehicle",
                options: ["Car", "Van / campervan"],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "hotels",
    title: "Hotels",
    groups: [
      {
        id: "hotel-packages",
        title: "Official hotel packages",
        entities: [
          {
            id: "hotel-2n-combo",
            name: "2 nights + 3-Day Festival Ticket",
            price: 619,
            type: "composite",
            includedItems: [
              "3-Day Festival Ticket (wave at checkout)",
              "2 hotel nights (twin/double, selected property)",
              "Breakfast",
              "Shuttle to festival (where offered)",
            ],
          },
          {
            id: "hotel-3n-combo",
            name: "3 nights + 3-Day Festival Ticket",
            price: 759,
            type: "composite",
            includedItems: [
              "3-Day Festival Ticket (wave at checkout)",
              "3 hotel nights (twin/double, selected property)",
              "Breakfast",
              "Shuttle to festival (where offered)",
            ],
          },
        ],
      },
      {
        id: "partner-hotels",
        title: "Partner hotels",
        entities: [
          {
            id: "hotel-room-only",
            name: "Partner hotel — room only",
            price: 195,
            type: "configurable_multi",
            pricingMode: "dynamic",
            variantAxes: [
              {
                id: "nights",
                label: "Nights",
                options: ["1", "2", "3"],
              },
              {
                id: "room",
                label: "Room type",
                options: ["Single", "Twin", "Double"],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "lockers",
    title: "Lockers",
    groups: [
      {
        id: "locker-rental",
        title: "Locker rental",
        entities: [
          {
            id: "locker-friday",
            name: "Friday Locker",
            price: 18,
            type: "configurable_single",
            variantAxes: [LOCKER_SIZE_AXIS],
          },
          {
            id: "locker-weekend",
            name: "Weekend Locker",
            price: 38,
            type: "configurable_single",
            variantAxes: [LOCKER_SIZE_AXIS],
          },
        ],
      },
    ],
  },
  {
    id: "apparel",
    title: "Apparel",
    groups: [
      {
        id: "official-merch",
        title: "Official merchandise",
        entities: [
          {
            id: "merch-hoodie",
            name: "Hoodie",
            price: 88,
            type: "configurable_single",
            variantAxes: [APPAREL_SIZE_AXIS],
          },
          {
            id: "merch-tee",
            name: "T-Shirt",
            price: 42,
            type: "configurable_single",
            variantAxes: [APPAREL_SIZE_AXIS],
          },
        ],
      },
    ],
  },
];
