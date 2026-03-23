import type { PlanEntity } from "./types";

/** Shuttle Bus: origin en la card (dropdown); salida/regreso en modal (2 pasos). */
export function isShuttleMultiFlow(entity: PlanEntity): boolean {
  const axes = entity.variantAxes?.map((a) => a.id) ?? [];
  return (
    entity.type === "configurable_multi" &&
    axes.includes("origin") &&
    axes.includes("departure") &&
    axes.includes("return")
  );
}
