import type { Metadata } from "next";
import OrdersView from "@/views/OrdersView";

export const metadata: Metadata = {
  title: "OverLand4x4 – My orders",
};

export default function Page() {
  return <OrdersView />;
}
