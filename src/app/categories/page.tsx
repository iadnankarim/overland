import type { Metadata } from "next";
import CategoriesView from "@/views/CategoriesView";

export const metadata: Metadata = {
  title: "OverLand4x4 – Categories",
  description: "Browse recycled and quality used 4x4 parts by category, from lights and bull bars to engines and diffs.",
};

export default function Page() {
  return <CategoriesView />;
}
