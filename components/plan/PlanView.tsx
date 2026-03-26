import type { PlanCategory } from "@/data/types";
import { FestivalNavbar } from "@/components/festival/FestivalNavbar";
import { PlanDesktopContent } from "./PlanDesktopContent";
import styles from "./plan.module.css";

interface PlanViewProps {
  categories: PlanCategory[];
}

export default function PlanView({ categories }: PlanViewProps) {
  return (
    <div className={styles.planPage}>
      {/* Solo nav sticky; trazo inferior aquí para separar de lo que sigue (tabs en desktop / título+tabs en mobile) */}
      <div className={styles.planStickyNav}>
        <FestivalNavbar embedSticky />
      </div>
      <PlanDesktopContent categories={categories} />
    </div>
  );
}
