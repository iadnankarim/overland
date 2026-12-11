"use client";
// Filter bar, product grid and buying guide for the Lights category. Filtering state lives in
// CategoryLightsView (passed as `v`). Prices and stock are sample values.
// Photos from Pexels, see public/assets/lights: headlight-right 15785276 · headlight-led 19292944 ·
// tail-right 4895432 · tail-pair 17722425 · fog-pair 1003849 · fog-left 17350999 · indicator-front
// 18904917 · light-bar 8050555 · driving 16625311 · hero 7890925.
import Link from "next/link";
import { Check, Heart, MapPin, Truck } from "lucide-react";
import { SortSelect } from "@/components/shop/shop-controls";
import Swipe from "@/components/ui/swipe";

const TYPES = ["All lights", "Headlights", "Tail lights", "Fog lights", "Indicators", "Light bars", "Driving lights"];

// Order matters: it matches the type / "fits Hilux" lists in CategoryLightsView.
const PRODUCTS = [
  { title: "Headlight assembly, left side", vehicle: "Toyota Hilux · 2016–2020", img: "/assets/products/headlight.jpg", badge: "Checked", hilux: true, ship: true, price: "$180", stock: 1 },
  { title: "Headlight assembly, right side", vehicle: "Toyota Hilux · 2016–2020", img: "/assets/lights/headlight-right.jpg", pos: "35% 60%", badge: "Checked", hilux: true, ship: true, price: "$180", stock: 1 },
  { title: "LED headlight, left side", vehicle: "Ford Ranger · 2015–2018", img: "/assets/lights/headlight-led.jpg", badge: "Tested", ship: false },
  { title: "Tail light, right side", vehicle: "Toyota Hilux · 2015–2020", img: "/assets/lights/tail-right.jpg", badge: "Checked", hilux: true, ship: true, price: "$95", stock: 2 },
  { title: "Tail light, left side", vehicle: "Ford Ranger PX · 2015–2018", img: "/assets/products/taillight.jpg", badge: "Minor marks", ship: true, price: "$90", stock: 1 },
  { title: "Tail lights, pair", vehicle: "Ford Ranger PX · 2015–2018", img: "/assets/lights/tail-pair.jpg", badge: "Pair", ship: true, price: "$220", stock: 1 },
  { title: "Fog lights with bezels, pair", vehicle: "Toyota Hilux · 2016–2020", img: "/assets/lights/fog-pair.jpg", badge: "Pair", hilux: true, ship: true, price: "$110", stock: 1 },
  { title: "Fog light, left side", vehicle: "Isuzu D-Max · 2017–2020", img: "/assets/lights/fog-left.jpg", pos: "85% 60%", badge: "Checked", ship: true, price: "$65", stock: 3 },
  { title: "Mirror indicator, right side", vehicle: "Toyota Hilux · 2015–2020", img: "/assets/products/mirror.jpg", badge: "Checked", hilux: true, ship: true, price: "$75", stock: 2 },
  { title: "Front indicator, left side", vehicle: "Ford Ranger PX · 2015–2018", img: "/assets/lights/indicator-front.jpg", badge: "Checked", ship: true, price: "$55", stock: 2 },
  { title: '32" LED light bar with brackets', vehicle: "Universal fit", img: "/assets/lights/light-bar.jpg", pos: "40% 50%", badge: "Tested", hilux: true, ship: true, price: "$260", stock: 1 },
  { title: '9" LED driving lights, pair', vehicle: "Universal fit", img: "/assets/lights/driving.jpg", zoom: "75% 100%", badge: "Pair", hilux: true, ship: false, price: "$190", stock: 1 },
];

const GUIDE = [
  { title: "Left or right?", text: "“Left” and “right” mean as you sit in the driver’s seat. Check which side you need before you order." },
  { title: "Halogen or LED?", text: "Many 4x4s came with both types. Match the bulb type on your old light, or send us a photo." },
  { title: "Use the part number", text: "The number on the back of the housing gives a perfect match. Search it on Shop parts." },
];

export default function LightsListing({ v }) {
  const fitOnly = v.swBg === "#2b6cc4";

  return (
    <>
      <section className="lt-wrap lt-top" aria-label="Lights for sale">
        <div className="or-bar">
          <div className="or-tabs" role="group" aria-label="Type of light">
            {TYPES.map((type, k) => (
              <button key={type} type="button" className="or-tab" aria-pressed={v["tyb" + k] !== "transparent"} onClick={v["ty" + k]}>
                {type} <span>{v["tyn" + k]}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="lt-head">
          <h2>
            {v.typeTitle} <span>{v.countLabel}</span>
          </h2>
          <div className="lt-controls">
            <div className="lt-fit-toggle">
              <button type="button" role="switch" aria-checked={fitOnly} aria-label="Only fits my 2018 Hilux" className="ac-switch" onClick={v.toggleFit}>
                <i />
              </button>
              Only fits my 2018 Hilux
            </div>
            <SortSelect className="h-10 min-w-[210px] rounded-lg border border-solid border-[#d0d5dd] [font-family:inherit]" />
          </div>
        </div>

        <div className="lt-grid">
          {PRODUCTS.map((p, k) =>
            v["it" + k] ? (
              <article key={p.title} className="pc-card sp-card">
                <Link href="/part-details" className="pc-media" tabIndex={-1} aria-hidden="true">
                  <img src={p.img} alt="" loading="lazy" decoding="async" draggable={false} style={p.zoom ? { transform: "scale(1.55)", transformOrigin: p.zoom } : { objectPosition: p.pos }} />
                  <span className="pc-badge">{p.badge}</span>
                  {p.hilux ? (
                    <span className="lt-fits">
                      <Check size={13} strokeWidth={3} />
                      Fits your Hilux
                    </span>
                  ) : null}
                </Link>
                <button type="button" className="pc-heart" aria-label={`Save: ${p.title}`}>
                  <Heart size={18} aria-hidden="true" />
                </button>
                <div className="pbody">
                  <div className="pc-info">
                    <span className="sp-fits">{p.vehicle}</span>
                    <h3 className="pc-title">
                      <Link href="/part-details">{p.title}</Link>
                    </h3>
                    <span className="sp-ship">
                      {p.ship ? <Truck size={15} aria-hidden="true" /> : <MapPin size={15} aria-hidden="true" />}
                      {p.ship ? "Ships nationwide" : "Click & collect"}
                    </span>
                  </div>
                  <div className="pc-foot">
                    {p.price ? (
                      <>
                        <div className="pc-price">
                          <strong>{p.price}</strong>
                          <span className="pc-stock">In stock: {p.stock}</span>
                        </div>
                        <button type="button" className="pc-btn" onClick={v.add} aria-label={`Add to cart: ${p.title}`}>
                          Add to cart
                        </button>
                      </>
                    ) : (
                      <>
                        <span className="lt-ask">Price on request</span>
                        <Link href="/request-part" className="pc-btn lt-request">
                          Request
                        </Link>
                      </>
                    )}
                  </div>
                </div>
              </article>
            ) : null,
          )}
        </div>

        {v.empty ? (
          <div className="or-card or-empty">
            <h3>None listed for your Hilux yet</h3>
            <p>It may still be on a vehicle in the yard. Send us a request and we’ll check.</p>
            <Link href="/request-part" className="ac-btn is-primary">
              Request this part
            </Link>
          </div>
        ) : null}
      </section>

      <section className="lt-wrap lt-guide" aria-labelledby="lt-guide">
        <h2 id="lt-guide">Before you buy a light</h2>
        <Swipe as="ul" bleed width="78%" label="Tip">
          {GUIDE.map((tip) => (
            <li key={tip.title}>
              <h3>{tip.title}</h3>
              <p>{tip.text}</p>
            </li>
          ))}
        </Swipe>
      </section>
    </>
  );
}
