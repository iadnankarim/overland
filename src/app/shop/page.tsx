import type { Metadata } from "next";
import ShopPartsView from "@/views/ShopPartsView";

export const metadata: Metadata = {
  title: "OverLand4x4 – Shop recycled Ford Ranger & Toyota Hilux parts",
  description:
    "Recycled and quality used 4x4 parts for Ford Ranger, Toyota Hilux and more. Pick your vehicle to see only the parts that fit.",
};

export default function Page() {
  return <ShopPartsView />;
}
