"use client";

import { EntityCardWrapper } from "@/components/plan/EntityCardWrapper";
import type { EntityCardDisplayProps } from "@/components/entityCardDisplay";
import { usePlanEntity } from "@/context/PlanEntityContext";

export type { EntityCardDisplayProps };

export default function EntityCard(props: EntityCardDisplayProps) {
  const entity = usePlanEntity();
  return <EntityCardWrapper entity={entity} display={props} />;
}
