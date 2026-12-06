import type { Metadata } from "next";
import PartDetailsView from "@/views/PartDetailsView";

export const metadata: Metadata = {
  title: "OverLand4x4 – Part details",
};

export default function Page() {
  return <PartDetailsView />;
}
