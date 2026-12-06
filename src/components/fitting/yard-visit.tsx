"use client";

// Fitting page "Visit the workshop": a real map (Leaflet + OpenStreetMap tiles) beside the address,
// opening hours and contact actions. Styles: .yv-* in globals.css.
import { useEffect, useRef, useState } from "react";
import "leaflet/dist/leaflet.css";
import type { Map as LeafletMap } from "leaflet";

// SAMPLE LOCATION (Rocklea, Brisbane). Replace with the yard's real latitude and longitude; the map pin
// and the "Get directions" button both use it.
const YARD = { lat: -27.5449, lng: 153.0087 };
const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${YARD.lat},${YARD.lng}`;

const HOURS = [
  { day: "Monday – Friday", time: "8:00 am – 5:00 pm", days: [1, 2, 3, 4, 5] },
  { day: "Saturday", time: "8:00 am – 5:00 pm", days: [6] },
  { day: "Sunday", time: "Closed", days: [0] },
];

function YardMap() {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let map: LeafletMap | undefined;
    let cancelled = false;
    // Leaflet touches `window`, so it is loaded only in the browser.
    import("leaflet").then((mod) => {
      const L = mod.default ?? mod;
      if (cancelled || !box.current) return;
      map = L.map(box.current, {
        center: [YARD.lat, YARD.lng],
        zoom: 15,
        scrollWheelZoom: false, // the page keeps scrolling over the map
        zoomControl: false,
      });
      L.control.zoom({ position: "topright" }).addTo(map);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(map);
      const pin = L.divIcon({
        className: "yv-pin",
        html: '<span class="yv-pin-pulse"></span><svg width="44" height="54" viewBox="0 0 44 54" aria-hidden="true"><path d="M22 0C10 0 1 9.2 1 20.6 1 35.5 22 54 22 54s21-18.5 21-33.4C43 9.2 34 0 22 0z" fill="#2b6cc4"/><circle cx="22" cy="20" r="8" fill="#fff"/></svg>',
        iconSize: [44, 54],
        iconAnchor: [22, 54],
      });
      L.marker([YARD.lat, YARD.lng], { icon: pin, title: "OverLand4x4 yard" })
        .addTo(map)
        .bindTooltip("OverLand4x4 yard", { permanent: true, direction: "top", offset: [0, -56], className: "yv-tip" });
    });
    return () => {
      cancelled = true;
      map?.remove();
    };
  }, []);

  return <div ref={box} className="yv-map" role="region" aria-label="Map showing the OverLand4x4 yard" />;
}

export default function YardVisit() {
  // Today's row is highlighted after mount, so server and browser markup match.
  const [today, setToday] = useState<number | null>(null);
  useEffect(() => setToday(new Date().getDay()), []);

  return (
    <section id="visit" className="yv" aria-labelledby="yv-title">
      <div className="yv-card">
        <YardMap />
        <div className="yv-info">
          <span className="yv-eyebrow">Visit the workshop</span>
          <h2 id="yv-title" className="yv-title">
            OverLand4x4 yard
          </h2>

          <div className="yv-row">
            <span className="yv-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z" />
                <circle cx="12" cy="9" r="2.5" />
              </svg>
            </span>
            <div>
              <small>Address</small>
              <strong>12 Sample Street, Rocklea QLD 4106</strong>
            </div>
          </div>
          <div className="yv-row">
            <span className="yv-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
              </svg>
            </span>
            <div>
              <small>Phone</small>
              <strong>
                <a href="tel:+61755504000">(07) 5550 4000</a>
              </strong>
            </div>
          </div>

          <div className="yv-hours">
            <p>Opening hours</p>
            <ul>
              {HOURS.map((h) => {
                const isToday = today !== null && h.days.includes(today);
                return (
                  <li key={h.day} className={isToday ? "is-today" : undefined}>
                    <span>
                      {h.day}
                      {isToday ? <em>Today</em> : null}
                    </span>
                    <strong className={h.time === "Closed" ? "is-closed" : undefined}>{h.time}</strong>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="yv-actions">
            <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="yv-btn yv-btn-primary">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 11l18-8-8 18-2-8z" />
              </svg>
              Get directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
