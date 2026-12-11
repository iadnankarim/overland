import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import ProtoBehaviors from "@/proto/ProtoBehaviors";
import StickyHeader from "@/components/layout/StickyHeader";

// Design font (prototype: Roboto 400 / 500 / 700). Used by the body rule in globals.css.
const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
  variable: "--font-roboto",
});

export const metadata: Metadata = {
  title: "OverLand4x4",
  description:
    "Recycled and quality used 4x4 parts, with Ford Ranger and Toyota Hilux specialists. Find parts that fit, sell your 4x4, and book on-site fitting.",
  icons: { icon: "/assets/overland-logo.png" },
};

// Every page brings its own header and footer, exactly as in the prototype.
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={roboto.variable}>
      <body>
        <ProtoBehaviors />
        <StickyHeader />
        {children}
      </body>
    </html>
  );
}
