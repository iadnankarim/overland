import type { Metadata } from "next";
import RequestPartView from "@/views/RequestPartView";

export const metadata: Metadata = {
  title: "OverLand4x4 – Request a part",
  description: "Can't find it? Tell us the recycled part you need for your Ranger, Hilux or other 4x4 and we'll reply with photos and a price.",
};

export default function Page() {
  return <RequestPartView />;
}
