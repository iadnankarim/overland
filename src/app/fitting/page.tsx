import type { Metadata } from "next";
import FittingView from "@/views/FittingView";

export const metadata: Metadata = {
  title: "OverLand4x4 – Fitting",
};

export default function Page() {
  return <FittingView />;
}
