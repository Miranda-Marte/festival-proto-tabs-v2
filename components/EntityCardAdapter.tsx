"use client";

import type { PlanEntity } from "@/data/types";
import EntityCard from "@/components/EntityCard";
import { PlanEntityProvider } from "@/context/PlanEntityContext";
import { buildEntityCardMeta } from "@/data/entityCardContent";

type Props = {
  entity: PlanEntity;
};

export default function EntityCardAdapter({ entity }: Props) {
  const ctaType =
    entity.type === "configurable_multi"
      ? "configure"
      : entity.type === "exploratory"
        ? "details"
        : "add";

  return (
    <PlanEntityProvider entity={entity}>
      <EntityCard
        title={entity.name}
        price={entity.price}
        meta={buildEntityCardMeta(entity)}
        variants={entity.variantAxes || []}
        benefits={
          entity.cardPreviewBullets?.length
            ? entity.cardPreviewBullets
            : entity.includedItems || []
        }
        dependency={
          entity.requires?.length ? "Festival ticket required" : undefined
        }
        ctaType={ctaType}
      />
    </PlanEntityProvider>
  );
}
