import type { Metadata } from "next";
import ProfileView from "@/views/ProfileView";

export const metadata: Metadata = {
  title: "OverLand4x4 – My profile",
};

export default function Page() {
  return <ProfileView />;
}
