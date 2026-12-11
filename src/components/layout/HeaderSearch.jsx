"use client";
// Header search: the icon opens an input in place, with matching parts listed under it. Used by every
// page header. The part list is sample data. Styles: .hs-* in globals.css.
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";

// [name, vehicle, price, photo, extra search words]
const PARTS = [
  ["Headlight assembly, left side", "Toyota Hilux", "$180", "products/headlight", "head light lamp lh front lights"],
  ["Headlight assembly, right side", "Toyota Hilux", "$180", "lights/headlight-right", "head light lamp rh front lights"],
  ["LED headlight, left side", "LandCruiser 200", "On request", "lights/headlight-led", "toyota land cruiser lc200 lamp lights"],
  ["Headlight, left side", "Ford Ranger", "$160", "categories/lights", "lamp lights front"],
  ["Tail light, left side", "Ford Ranger", "$90", "products/taillight", "taillight lamp rear lights"],
  ["Steel bull bar with lights", "Ford Ranger", "$720", "products/bullbar", "bullbar bumper front"],
  ["Radiator with fan shroud", "Ford Ranger", "$240", "products/radiator", "cooling engine"],
  ["6-speed manual gearbox", "Ford Ranger", "$1,450", "products/transfer", "gear box transmission"],
  ["Front coil-over struts", "Ford Ranger", "$520", "products/struts", "suspension coilover shock shocks"],
  ['17" alloy wheels with tyres', "Ford Ranger", "$1,100", "products/wheels", "wheel rim rims tire tyre"],
  ["Tail light, right side", "Toyota Hilux", "$95", "lights/tail-right", "taillight lamp rear lights"],
  ["Fog lights with bezels, pair", "Toyota Hilux", "$110", "lights/fog-pair", "fog light lamp front"],
  ["Mirror indicator, right side", "Toyota Hilux", "$75", "products/mirror", "blinker light lights"],
  ['32" LED light bar', "Universal fit", "$260", "lights/light-bar", "lightbar lights"],
  ["Side mirror, power fold, right", "Toyota Hilux", "$140", "products/mirror", "door wing"],
  ["Radiator with fan shroud", "Toyota Hilux", "$240", "products/radiator", "cooling engine"],
  ["2.8L diesel engine (1GD)", "Hilux · Prado · Fortuner", "$4,800", "products/engine", "motor toyota"],
  ["6-speed manual gearbox", "Toyota Hilux", "$1,450", "products/transfer", "gear box transmission"],
  ["Transfer case, automatic", "Mitsubishi Pajero", "$1,350", "categories/gearbox", "gearbox"],
  ["Front coil-over struts", "Toyota Hilux", "$520", "products/struts", "suspension coilover shock shocks"],
  ["Steel bull bar with lights", "Toyota Hilux", "$690", "products/bullbar", "bullbar bumper front"],
  ['17" alloy wheels with tyres', "Toyota Hilux", "$1,100", "products/wheels", "wheel rim rims tire tyre"],
];
export default function HeaderSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const root = useRef(null);
  const trigger = useRef(null);
  const input = useRef(null);
  const router = useRouter();

  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const hits = words.length
    ? PARTS.filter(([name, vehicle, , , extra]) => {
        const haystack = `${name} ${vehicle} ${extra}`.toLowerCase();
        return words.every((word) => haystack.includes(word));
      })
    : [];

  const close = () => {
    setOpen(false);
    setQuery("");
  };

  // Focus the input when it opens, and close it on a click anywhere else.
  useEffect(() => {
    if (!open) return undefined;
    input.current?.focus();
    const outside = (e) => {
      if (!root.current?.contains(e.target)) close();
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);

  return (
    <div
      ref={root}
      className={open ? "hs is-open" : "hs"}
      onKeyDown={(e) => {
        if (e.key !== "Escape") return;
        close();
        trigger.current?.focus();
      }}
    >
      <button ref={trigger} type="button" className="glass glass-btn hs-trigger" aria-label="Search" aria-expanded={open} onClick={() => setOpen(true)}>
        <Search size={20} aria-hidden="true" />
      </button>

      {open ? (
        <form
          role="search"
          className="glass hs-box"
          onSubmit={(e) => {
            e.preventDefault();
            if (!words.length) return;
            close();
            router.push(hits.length ? "/part-details" : "/request-part");
          }}
        >
          <Search size={18} aria-hidden="true" />
          <input ref={input} type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search parts" aria-label="Search parts" />
          <button type="button" aria-label="Close search" onClick={close}>
            <X size={16} aria-hidden="true" />
          </button>
        </form>
      ) : null}

      {open && words.length ? (
        <div className="hs-drop">
          {hits.length ? (
            <ul>
              {hits.map(([name, vehicle, price, photo]) => (
                <li key={name}>
                  <Link href="/part-details" onClick={close}>
                    <img src={`/assets/${photo}.jpg`} alt="" />
                    <span>
                      <strong>{name}</strong>
                      <small>{vehicle}</small>
                    </span>
                    <b>{price}</b>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p role="status">
              No parts found.{" "}
              <Link href="/request-part" onClick={close}>
                Ask us to find it
              </Link>
            </p>
          )}
        </div>
      ) : null}
    </div>
  );
}
