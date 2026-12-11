import type { Metadata } from "next";
import ContactView from "@/views/ContactView";

export const metadata: Metadata = {
  title: "OverLand4x4 – Contact",
  description: "Call, message or visit the yard for recycled Ford Ranger and Toyota Hilux parts and on-site fitting.",
};

export default function Page() {
  return <ContactView />;
}
