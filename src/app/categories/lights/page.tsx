import type { Metadata } from "next";
import CategoryLightsView from "@/views/CategoryLightsView";

export const metadata: Metadata = {
  title: "OverLand4x4 – Lights",
};

export default function Page() {
  return <CategoryLightsView />;
}
