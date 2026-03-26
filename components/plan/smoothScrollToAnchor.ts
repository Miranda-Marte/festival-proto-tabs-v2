/**
 * Scroll vertical suave hasta una sección, alineando su borde superior con la
 * línea bajo las tabs fijas (misma referencia que el scroll spy).
 */
export function smoothScrollToAnchorById(
  elementId: string,
  options?: { durationMs?: number; onComplete?: () => void },
): void {
  if (typeof window === "undefined") return;
  const el = document.getElementById(elementId);
  if (!el) return;

  const durationMs = options?.durationMs ?? 1200;
  const sticky = document.querySelector("[data-sticky-tabs]");
  const line = sticky ? sticky.getBoundingClientRect().bottom : 120;
  const rect = el.getBoundingClientRect();
  const startY = window.scrollY;
  const targetY = Math.max(0, startY + rect.top - line);
  const distance = targetY - startY;

  if (Math.abs(distance) < 2) {
    options?.onComplete?.();
    return;
  }

  const easeInOutCubic = (t: number) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  let startTime: number | null = null;

  const step = (now: number) => {
    if (startTime === null) startTime = now;
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / durationMs, 1);
    const eased = easeInOutCubic(progress);
    window.scrollTo(0, startY + distance * eased);
    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      options?.onComplete?.();
    }
  };

  requestAnimationFrame(step);
}
