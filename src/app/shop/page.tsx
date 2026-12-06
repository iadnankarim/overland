import type { Metadata } from "next";
import ShopPartsView from "@/views/ShopPartsView";

export const metadata: Metadata = {
  title: "OverLand4x4 – Shop parts",
};

export default function Page() {
  return <ShopPartsView />;
}
