import type { Metadata } from "next";
import SignupView from "@/views/SignupView";

export const metadata: Metadata = {
  title: "OverLand4x4 – Sign up",
};

export default function Page() {
  return <SignupView />;
}
