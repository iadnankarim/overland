import type { Metadata } from "next";
import CategoryLightsView from "@/views/CategoryLightsView";

export const metadata: Metadata = {
  title: "OverLand4x4 – Lights",
  description: "Recycled headlights, tail lights, fog lights and light bars for Ford Ranger, Toyota Hilux and other 4x4s.",
};

export default function Page() {
  return <CategoryLightsView />;
}
