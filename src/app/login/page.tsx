import type { Metadata } from "next";
import LoginView from "@/views/LoginView";

export const metadata: Metadata = {
  title: "OverLand4x4 – Log in",
};

export default function Page() {
  return <LoginView />;
}
