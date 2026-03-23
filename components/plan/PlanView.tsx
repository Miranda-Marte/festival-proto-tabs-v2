import type { PlanCategory } from "@/data/types";
import { FestivalGallery } from "@/components/festival/FestivalGallery";
import { FestivalNavbar } from "@/components/festival/FestivalNavbar";
import cartStyles from "./cart.module.css";
import { Cart } from "./Cart";
import { CategorySection } from "./CategorySection";
import styles from "./plan.module.css";
import { Tabs } from "./Tabs";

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
      <div className={styles.planGallerySlot}>
        <FestivalGallery />
      </div>
      <h1 className={`${styles.eventTitle} ${styles.planTitleSlot}`}>
        Awakenings Festival
      </h1>
      <div className={styles.planTabsSlot} data-sticky-tabs>
        <div className={styles.stickyTabsBar}>
          <Tabs categories={categories} />
        </div>
      </div>
      <div className={styles.planMainShell}>
        <div className={styles.planBodyLayout}>
          <div className={styles.planMainColumn}>
            <div className={styles.planContentColumn}>
              {categories.map((category) => (
                <CategorySection key={category.id} category={category} />
              ))}
            </div>
          </div>
          <aside className={styles.planCartColumn}>
            <Cart mode="desktop" className={cartStyles.cartPanelFloat} />
          </aside>
        </div>
        <Cart mode="mobile" />
      </div>
    </div>
  );
}
