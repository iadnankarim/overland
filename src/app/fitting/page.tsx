import type { Metadata } from "next";
import FittingView from "@/views/FittingView";

export const metadata: Metadata = {
  title: "OverLand4x4 – Fitting",
  description: "Buy a recycled or quality used part from us and have it fitted at our on-site workshop. No booking needed.",
};

export default function Page() {
  return <FittingView />;
}
