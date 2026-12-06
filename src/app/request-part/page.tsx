import type { Metadata } from "next";
import RequestPartView from "@/views/RequestPartView";

export const metadata: Metadata = {
  title: "OverLand4x4 – Request a part",
};

export default function Page() {
  return <RequestPartView />;
}
