import type { Metadata } from "next";
import CartView from "@/views/CartView";

export const metadata: Metadata = {
  title: "OverLand4x4 – Cart",
};

export default function Page() {
  return <CartView />;
}
