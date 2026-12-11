import type { Metadata } from "next";
import HomeView from "@/views/HomeView";

export const metadata: Metadata = {
  title: "OverLand4x4 – Recycled Ford Ranger & Toyota Hilux 4x4 parts",
};

export default function Page() {
  return <HomeView />;
}
