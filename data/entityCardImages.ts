/**
 * Unsplash URLs for entity card hero images (w=800 for reasonable weight).
 */
export const ENTITY_CARD_IMAGES: Record<string, string> = {
  "ticket-friday":
    "https://images.unsplash.com/photo-1470229722913-7c0e3326365b?auto=format&fit=crop&w=800&q=80",
  "ticket-saturday":
    "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=800&q=80",
  "ticket-sunday":
    "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=800&q=80",
  "ticket-3day":
    "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80",
  "ticket-vip-deck-day":
    "https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?auto=format&fit=crop&w=800&q=80",
  "ticket-vip-weekend":
    "https://images.unsplash.com/photo-1429962714451-bb934ecdc704?auto=format&fit=crop&w=800&q=80",
  "camp-bundle-grand":
    "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=800&q=80",
  "camp-bundle-comfort":
    "https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&w=800&q=80",
  "camp-safari-tent":
    "https://images.unsplash.com/photo-1525818916301-9f89e038c330?auto=format&fit=crop&w=800&q=80",
  "camp-friends-field":
    "https://images.unsplash.com/photo-1496545672470-20e6354d05e3?auto=format&fit=crop&w=800&q=80",
  "camp-cabin":
    "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=800&q=80",
  "camp-comfort-lodge":
    "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=800&q=80",
  "camp-glamping-pod":
    "https://images.unsplash.com/photo-1587061949409-02df41d5e562?auto=format&fit=crop&w=800&q=80",
  "trans-shuttle":
    "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80",
  "park-day":
    "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=800&q=80",
  "park-weekend":
    "https://images.unsplash.com/photo-1621929747188-a66291828f49?auto=format&fit=crop&w=800&q=80",
  "hotel-2n-combo":
    "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
  "hotel-3n-combo":
    "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80",
  "hotel-room-only":
    "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80",
  "locker-friday":
    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80",
  "locker-weekend":
    "https://images.unsplash.com/photo-1590340448187-3ada8835c180?auto=format&fit=crop&w=800&q=80",
  "merch-hoodie":
    "https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&w=800&q=80",
  "merch-tee":
    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
};

/** Two extra photos per card (hero = ENTITY_CARD_IMAGES[id]) for modal gallery navigation. */
export const ENTITY_CARD_GALLERY_EXTRAS: Record<string, readonly [string, string]> = {
  "ticket-friday": [
    "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80",
  ],
  "ticket-saturday": [
    "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1501386761578-eac53c098b58?auto=format&fit=crop&w=800&q=80",
  ],
  "ticket-sunday": [
    "https://images.unsplash.com/photo-1478147427282-58a87a120781?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=800&q=80",
  ],
  "ticket-3day": [
    "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=800&q=80",
  ],
  "ticket-vip-deck-day": [
    "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?auto=format&fit=crop&w=800&q=80",
  ],
  "ticket-vip-weekend": [
    "https://images.unsplash.com/photo-1470229722913-7c0e3326365b?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1429962714451-bb934ecdc704?auto=format&fit=crop&w=800&q=80",
  ],
  "camp-bundle-grand": [
    "https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&w=800&q=80",
  ],
  "camp-bundle-comfort": [
    "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1496545672470-20e6354d05e3?auto=format&fit=crop&w=800&q=80",
  ],
  "camp-safari-tent": [
    "https://images.unsplash.com/photo-1504851149312-8a7b713d977c?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1470246973918-29a93221c455?auto=format&fit=crop&w=800&q=80",
  ],
  "camp-friends-field": [
    "https://images.unsplash.com/photo-1525818916301-9f89e038c330?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1532339142463-fd0a8979791a?auto=format&fit=crop&w=800&q=80",
  ],
  "camp-cabin": [
    "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1510798837281-ecc5bdac879b?auto=format&fit=crop&w=800&q=80",
  ],
  "camp-comfort-lodge": [
    "https://images.unsplash.com/photo-1587061949409-02df41d5e562?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=800&q=80",
  ],
  "camp-glamping-pod": [
    "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=800&q=80",
  ],
  "trans-shuttle": [
    "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=800&q=80",
  ],
  "park-day": [
    "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=800&q=80",
  ],
  "park-weekend": [
    "https://images.unsplash.com/photo-1621929747188-a66291828f49?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1494783367193-149034c05e8f?auto=format&fit=crop&w=800&q=80",
  ],
  "hotel-2n-combo": [
    "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
  ],
  "hotel-3n-combo": [
    "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80",
  ],
  "hotel-room-only": [
    "https://images.unsplash.com/photo-1590490360182-c33de577a351?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80",
  ],
  "locker-friday": [
    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=800&q=80",
  ],
  "locker-weekend": [
    "https://images.unsplash.com/photo-1590340448187-3ada8835c180?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?auto=format&fit=crop&w=800&q=80",
  ],
  "merch-hoodie": [
    "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=800&q=80",
  ],
  "merch-tee": [
    "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
  ],
};

/** All gallery URLs for an entity (hero + extras), for card + lightbox. */
export function getEntityCardGallery(entityId: string): string[] {
  const primary = ENTITY_CARD_IMAGES[entityId];
  if (!primary) return [];
  const pair = ENTITY_CARD_GALLERY_EXTRAS[entityId];
  if (!pair) return [primary];
  return [primary, pair[0], pair[1]];
}
