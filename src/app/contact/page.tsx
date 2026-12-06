import type { Metadata } from "next";
import ContactView from "@/views/ContactView";

export const metadata: Metadata = {
  title: "OverLand4x4 – Contact",
};

export default function Page() {
  return <ContactView />;
}
