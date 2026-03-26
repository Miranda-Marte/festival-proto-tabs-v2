"use client";

import {
  createContext,
  useContext,
  type ReactNode,
} from "react";
import type { PlanEntity } from "@/data/types";

const PlanEntityContext = createContext<PlanEntity | null>(null);

export function PlanEntityProvider({
  entity,
  children,
}: {
  entity: PlanEntity;
  children: ReactNode;
}) {
  return (
    <PlanEntityContext.Provider value={entity}>
      {children}
    </PlanEntityContext.Provider>
  );
}

export function usePlanEntity(): PlanEntity {
  const ctx = useContext(PlanEntityContext);
  if (!ctx) {
    throw new Error("usePlanEntity must be used within PlanEntityProvider");
  }
  return ctx;
}
