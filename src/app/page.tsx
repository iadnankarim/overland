import type { Metadata } from "next";
import HomeView from "@/views/HomeView";

export const metadata: Metadata = {
  title: "OverLand4x4 – 4x4 parts, wreckers & fitting",
};

export default function Page() {
  return <HomeView />;
}
