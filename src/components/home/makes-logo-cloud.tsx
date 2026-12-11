"use client";

// "Makes we stock" strip on the home page (Ford and Toyota first, they are the specialty): the logo-cloud-3 marquee with the car makes we carry
// parts for. Simple Icons has no mark for Isuzu, Land Rover or Mercedes-Benz, so those show their
// name only.
import type { SVGProps } from "react";
import LogoCloudBlock, { type LogoCloudItem } from "@/components/ui/logo-cloud-3";
import { MAKE_LOGO_PATHS } from "@/components/home/make-logo-paths";

function makeIcon(slug: string, name: string) {
  const d = MAKE_LOGO_PATHS[slug];
  const Icon = (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d={d} />
    </svg>
  );
  Icon.displayName = `${name}Logo`;
  return Icon;
}

const MAKES: LogoCloudItem[] = [
  { name: "Ford", Icon: makeIcon("ford", "Ford") },
  { name: "Toyota", Icon: makeIcon("toyota", "Toyota") },
  { name: "Nissan", Icon: makeIcon("nissan", "Nissan") },
  { name: "Mitsubishi", Icon: makeIcon("mitsubishi", "Mitsubishi") },
  { name: "Isuzu" },
  { name: "Mazda", Icon: makeIcon("mazda", "Mazda") },
  { name: "Land Rover" },
  { name: "Jeep", Icon: makeIcon("jeep", "Jeep") },
  { name: "Suzuki", Icon: makeIcon("suzuki", "Suzuki") },
  { name: "Mercedes-Benz" },
  { name: "Volkswagen", Icon: makeIcon("volkswagen", "Volkswagen") },
];

export default function MakesLogoCloud() {
  return <LogoCloudBlock title="Ford and Toyota specialists, with parts for the other 4x4 makes you drive" logos={MAKES} className="makes-band" />;
}
