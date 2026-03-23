import PlanView from "@/components/plan/PlanView";
import { categories } from "@/data";

export default function Page() {
  return <PlanView categories={categories} />;
}
