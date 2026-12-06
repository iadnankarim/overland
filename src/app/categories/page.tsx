import type { Metadata } from "next";
import CategoriesView from "@/views/CategoriesView";

export const metadata: Metadata = {
  title: "OverLand4x4 – Categories",
};

export default function Page() {
  return <CategoriesView />;
}
