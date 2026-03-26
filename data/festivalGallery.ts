/** Imagen principal del grid hero (alta resolución). */
const HERO_SHARP =
  "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=2400&q=90";

export const FESTIVAL_GALLERY_IMAGES = [
  HERO_SHARP,
  "/festival-hero-header.png",
  "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1920&q=85",
  "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=1920&q=85",
  "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=1920&q=85",
  "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=1920&q=85",
  "https://images.unsplash.com/photo-1429962714451-bb934ecdc64?auto=format&fit=crop&w=1920&q=85",
  "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1920&q=85",
  "https://images.unsplash.com/photo-1540039155733-5bb30b53aa88?auto=format&fit=crop&w=1920&q=85",
  "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1920&q=85",
  "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1920&q=85",
] as const;

/** Celda grande izquierda = misma imagen que antes en el carrusel hero. */
export const FESTIVAL_GRID_MAIN_SRC = FESTIVAL_GALLERY_IMAGES[0];

/** Cuatro miniaturas derecha (se omiten índices 0–1: hero + asset local baja resolución). */
export const FESTIVAL_GRID_THUMB_SRCS = FESTIVAL_GALLERY_IMAGES.slice(2, 6);

/** Índices en `FESTIVAL_GALLERY_IMAGES` al abrir el modal desde cada celda del grid. */
export const FESTIVAL_GRID_MODAL_INDICES = [0, 2, 3, 4, 5] as const;

/** @deprecated Usar FESTIVAL_GALLERY_IMAGES[0] */
export const FESTIVAL_GALLERY = {
  hero: HERO_SHARP,
} as const;
