"use client";
// Generated from overland4x4-prototype/categories.html — same markup, styles and behaviour as the prototype.
import Link from "next/link";
import SiteFooter from "@/components/layout/SiteFooter";
import HeaderSearch from "@/components/layout/HeaderSearch";
import HelpBand from "@/components/layout/HelpBand";
import MakesCarousel from "@/components/categories/makes-carousel";
import { DCLogic, useDC } from "@/proto/runtime";

// Category cards, in the same order as the group filter (groupsOf in the logic below).
// "From" prices are placeholders to replace with real ones. Photos are from Pexels (interior: 20312398).
const CATEGORY_CARDS = [
  { name: "Lights", img: "/assets/categories/lights.jpg", desc: "Headlights, tail lights, indicators, fog and driving lights.", price: "$95" },
  { name: "Body & Bull Bars", img: "/assets/categories/bullbars.jpg", desc: "Bull bars, bumpers, doors and tailgates, bonnets and guards.", price: "$120" },
  { name: "Mirrors & Exterior", img: "/assets/products/mirror.jpg", desc: "Side mirrors, grilles, flares and door handles for your 4x4.", price: "$60" },
  { name: "Engines & Turbos", img: "/assets/categories/engines.jpg", desc: "Complete engines, turbos, injectors and alternators.", price: "$150" },
  { name: "Cooling & Radiators", img: "/assets/products/radiator.jpg", desc: "Radiators, fans and shrouds, intercoolers, all pressure checked.", price: "$90" },
  { name: "Gearbox & Transfer", img: "/assets/categories/gearbox.jpg", desc: "Manual and auto gearboxes, transfer cases and clutches.", price: "$250" },
  { name: "Diffs & Axles", img: "/assets/categories/diffs.jpg", desc: "Front and rear diffs, axle housings and tailshafts.", price: "$180" },
  { name: "Suspension & Steering", img: "/assets/categories/suspension.jpg", desc: "Coil-overs, leaf springs, steering racks and control arms.", price: "$85" },
  { name: "Wheels & Tyres", img: "/assets/categories/wheels.jpg", desc: "Alloy and steel wheels, tyres and spare wheel carriers.", price: "$110" },
  { name: "Interior & Electrical", img: "/assets/categories/interior.jpg", desc: "Seats, dash and clusters, ECUs and modules, switches and wiring.", price: "$40" },
];

// "Shop by area": hotspot positions on the vehicle photo, in the same order as the zones below.
const AREAS = [
  { name: "Front end", x: "10.5%", y: "54%" },
  { name: "Engine bay", x: "22%", y: "49.5%" },
  { name: "Cabin & interior", x: "42%", y: "42%" },
  { name: "Drivetrain", x: "46%", y: "70.5%" },
  { name: "Wheels & suspension", x: "72.4%", y: "71%" },
  { name: "Rear end", x: "91.5%", y: "53%" },
];

class CategoriesLogic extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { group: 0, zone: 0 };
  }
  renderVals() {
    const st = this.state || {};
    const g = st.group || 0,
      z = st.zone || 0;
    const groupsOf = [1, 1, 1, 2, 2, 2, 2, 2, 2, 3];
    const zones = [
      [
        "Front end",
        "Everything at the nose of your 4x4: protection, lights and panels.",
        ["Bull bars & bumpers", "Headlights", "Grilles", "Bonnets & guards"],
      ],
      [
        "Engine bay",
        "Engines and the parts that keep them running cool.",
        ["Complete engines", "Turbos & injectors", "Radiators & fans", "Alternators & starters"],
      ],
      [
        "Cabin & interior",
        "Seats, dash, electronics and everything inside.",
        ["Seats", "Dash & clusters", "ECUs & modules", "Switches & wiring"],
      ],
      [
        "Drivetrain",
        "The parts that send power to the wheels.",
        ["Gearboxes", "Transfer cases", "Diffs & axles", "Tailshafts"],
      ],
      [
        "Wheels & suspension",
        "Ride, handling and grip for on and off road.",
        ["Rims & tyres", "Coil-overs & shocks", "Steering racks", "Hubs & bearings"],
      ],
      [
        "Rear end",
        "Tray, tub and tail of the vehicle.",
        ["Tailgates", "Tail lights", "Rear bumpers & steps", "Towbars"],
      ],
    ];
    const v = {};
    let count = 0;
    for (let k = 0; k < 10; k++) {
      const on = g === 0 || groupsOf[k] === g;
      v["show" + k] = on;
      if (on) count++;
    }
    for (let k = 0; k < 4; k++) {
      v["f" + k] = () => this.setState({ group: k });
      v["fb" + k] = g === k ? "#1b1f24" : "transparent";
      v["fc" + k] = g === k ? "#ffffff" : "#1b1f24";
    }
    for (let k = 0; k < 6; k++) {
      const on = z === k;
      v["z" + k] = () => this.setState({ zone: k });
      v["zb" + k] = on ? "#2b6cc4" : "rgba(27,31,36,0.75)";
      v["zh" + k] = on ? "hot" : "";
      v["zcb" + k] = on ? "#ffffff" : "transparent";
      v["zcc" + k] = on ? "#1b1f24" : "#ffffff";
    }
    const Z = zones[z];
    return {
      ...v,
      countLabel: count + " categories",
      zNum: String(z + 1),
      zTitle: Z[0],
      zDesc: Z[1],
      zl0: Z[2][0],
      zl1: Z[2][1],
      zl2: Z[2][2],
      zl3: Z[2][3],
    };
  }
}

export default function CategoriesView() {
  const v = useDC(CategoriesLogic);
  return (
    <>
      <div style={{ width: "100%", background: "#f1f3f6" }}>
        <section aria-label="Categories" style={{ padding: "16px 16px 0" }}>
          <div
            className="page-hero"
            style={{
              position: "relative",
              borderRadius: "32px",
              overflow: "hidden",
              background: "#0f1216",
              paddingBottom: "120px",
            }}
          >
            <img
              src="/assets/hero-forest.svg"
              alt=""
              style={{
                position: "absolute",
                inset: "0",
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "60% 60%",
                opacity: "0.5",
              }}
            />{" "}
            <div
              style={{
                position: "absolute",
                inset: "0",
                background:
                  "linear-gradient(90deg, rgba(8,10,14,0.9) 0%, rgba(8,10,14,0.6) 50%, rgba(8,10,14,0.3) 100%)",
              }}
            />{" "}
            <header
              style={{
                position: "relative",
                zIndex: "3",
                maxWidth: "var(--hero-max)",
                margin: "0 auto",
                padding: "24px 32px",
                display: "flex",
                alignItems: "center",
                gap: "24px",
              }}
            >
              <Link
                href="/"
                aria-label="OverLand 4x4 home"
                style={{ display: "flex", alignItems: "center", textDecoration: "none" }}
              >
                <img
                  src="/assets/overland-logo.png"
                  alt="OverLand 4x4"
                  style={{ height: "72px", width: "auto", display: "block" }}
                />{" "}
              </Link>{" "}
              <nav
                className="navlinks glass"
                aria-label="Main"
                style={{ display: "flex", gap: "2px", padding: "5px", borderRadius: "999px", margin: "0 auto" }}
              >
                <Link href="/" className="navlink">
                  Home
                </Link>{" "}
                <Link href="/shop" className="navlink">
                  Shop parts
                </Link>{" "}
                <Link
                  href="/categories"
                  className="navlink"
                  aria-current="page"
                >
                  Categories
                </Link>{" "}
                <Link href="/fitting" className="navlink">
                  Fitting
                </Link>{" "}
                <Link href="/contact" className="navlink">
                  Contact
                </Link>{" "}
              </nav>{" "}
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginLeft: "auto" }}>
                <HeaderSearch />{" "}
                <Link
                  href="/profile"
                  aria-label="My account"
                  className="glass"
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "999px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#ffffff",
                  }}
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
                  </svg>
                </Link>{" "}
                <Link
                  href="/cart"
                  aria-label="Cart"
                  className="glass"
                  style={{
                    position: "relative",
                    width: "48px",
                    height: "48px",
                    borderRadius: "999px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#ffffff",
                  }}
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="9" cy="20" r="1.5" />
                    <circle cx="18" cy="20" r="1.5" />
                    <path d="M2 3h3l2.5 12h12L22 7H6.2" />
                  </svg>
                  <span
                    style={{
                      position: "absolute",
                      top: "-2px",
                      right: "-2px",
                      minWidth: "20px",
                      height: "20px",
                      padding: "0 5px",
                      borderRadius: "999px",
                      background: "#f08c2e",
                      color: "#1b1f24",
                      fontSize: "12px",
                      fontWeight: "700",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {v.cart}
                  </span>
                </Link>{" "}
                <button
                  type="button"
                  className="menu-btn glass"
                  aria-label="Open menu"
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "999px",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#ffffff",
                  }}
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M4 7h16M4 12h16M4 17h16" />
                  </svg>
                </button>{" "}
              </div>{" "}
            </header>{" "}
            <div className="glass sp-vehicle">
              <div className="sp-vehicle-head">
                <span>Your vehicle</span>
                <span className="sp-saved">
                  <i aria-hidden="true" />
                  Saved
                </span>
              </div>
              <div className="sp-vehicle-body">
                <div className="sp-vehicle-img">
                  <img src="/assets/vehicle-sand.svg" alt="" />
                </div>
                <div style={{ minWidth: "0" }}>
                  <p className="sp-vehicle-name">2018 Toyota Hilux SR5</p>
                  <div className="sp-vehicle-tags">
                    <span>2.8L diesel</span>
                    <span>Automatic</span>
                  </div>
                </div>
              </div>
              <div className="sp-vehicle-actions">
                <button type="button" className="sp-btn-light">
                  Change vehicle
                </button>
                <button type="button" className="sp-btn-ghost">
                  Clear
                </button>
              </div>
            </div>
            <div
              style={{
                position: "relative",
                zIndex: "2",
                maxWidth: "var(--hero-max)",
                margin: "0 auto",
                padding: "40px 32px 0",
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "32px",
                color: "#ffffff",
              }}
            >
              <div style={{ flex: "1 1 520px", display: "flex", flexDirection: "column", gap: "18px" }}>
                <nav
                  aria-label="Breadcrumb"
                  style={{ display: "flex", gap: "8px", fontSize: "14px", color: "rgba(255,255,255,0.7)" }}
                >
                  <Link href="/" style={{ color: "rgba(255,255,255,0.85)", textDecoration: "none" }}>
                    Home
                  </Link>
                  <span>/</span>
                  <span style={{ color: "#ffffff" }}>Categories</span>
                </nav>{" "}
                <span className="sp-eyebrow">
                  <i aria-hidden="true" />
                  10 categories, from lights to diffs
                </span>
                <h1
                  style={{
                    margin: "0",
                    fontSize: "clamp(40px, 5vw, 72px)",
                    lineHeight: "1",
                    fontWeight: "700",
                    letterSpacing: "-2px",
                  }}
                >
                  Every part, sorted.
                </h1>{" "}
                <p
                  style={{
                    margin: "0",
                    fontSize: "18px",
                    lineHeight: "1.55",
                    color: "rgba(255,255,255,0.8)",
                    maxWidth: "520px",
                  }}
                >
                  Browse by category, by area of the vehicle, or by make and model.
                </p>{" "}
                <form
                  role="search"
                  style={{
                    marginTop: "8px",
                    maxWidth: "640px",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "8px",
                    borderRadius: "999px",
                    background: "#ffffff",
                  }}
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#5b6470"
                    strokeWidth="2"
                    strokeLinecap="round"
                    aria-hidden="true"
                    style={{ marginLeft: "14px", flex: "none" }}
                  >
                    <circle cx="11" cy="11" r="7" />
                    <path d="M20 20l-4-4" />
                  </svg>{" "}
                  <label htmlFor="cat-q" style={{ position: "absolute", left: "-9999px" }}>
                    Find a category
                  </label>{" "}
                  <input
                    id="cat-q"
                    type="search"
                    placeholder="Find a category, e.g. turbo"
                    style={{
                      flex: "1",
                      minWidth: "0",
                      height: "48px",
                      border: "0",
                      outline: "none",
                      font: "inherit",
                      fontSize: "16px",
                      color: "#1b1f24",
                      background: "transparent",
                    }}
                  />{" "}
                  <button
                    type="submit"
                    style={{
                      height: "52px",
                      padding: "0 24px",
                      border: "0",
                      borderRadius: "999px",
                      background: "#2b6cc4",
                      color: "#ffffff",
                      font: "inherit",
                      fontSize: "16px",
                      fontWeight: "500",
                      cursor: "pointer",
                    }}
                  >
                    Search
                  </button>{" "}
                </form>{" "}
                <div className="sp-popular">
                  <span>Popular:</span>
                  {["Turbos", "Headlights", "Bull bars", "Radiators", "Diffs"].map((t) => (
                    <button key={t} type="button">
                      {t}
                    </button>
                  ))}
                </div>
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </section>{" "}
        <section
          style={{ position: "relative", zIndex: "5", maxWidth: "var(--page-max)", margin: "-46px auto 0", padding: "0 24px" }}
        >
          <div
            className="noscroll"
            style={{
              background: "#ffffff",
              borderRadius: "32px",
              padding: "16px",
              boxShadow: "0 24px 64px rgba(15,18,22,0.12)",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              overflowX: "auto",
            }}
          >
            <button
              type="button"
              onClick={v.f0}
              style={{
                flex: "0 0 auto",
                height: "60px",
                padding: "0 26px 0 20px",
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                border: "0",
                borderRadius: "999px",
                background: v.fb0,
                color: v.fc0,
                font: "inherit",
                fontSize: "16px",
                fontWeight: "500",
                cursor: "pointer",
                transition: "background .2s",
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="4" y="4" width="7" height="7" rx="2" /><rect x="13" y="4" width="7" height="7" rx="2" /><rect x="4" y="13" width="7" height="7" rx="2" /><rect x="13" y="13" width="7" height="7" rx="2" /></svg>
              All categories
            </button>{" "}
            <button
              type="button"
              onClick={v.f1}
              style={{
                flex: "0 0 auto",
                height: "60px",
                padding: "0 26px 0 20px",
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                border: "0",
                borderRadius: "999px",
                background: v.fb1,
                color: v.fc1,
                font: "inherit",
                fontSize: "16px",
                fontWeight: "500",
                cursor: "pointer",
                transition: "background .2s",
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 13l1.5-4.5A2 2 0 0 1 8.4 7h7.2a2 2 0 0 1 1.9 1.5L19 13v4H5z" /><circle cx="8" cy="17" r="1.5" /><circle cx="16" cy="17" r="1.5" /></svg>
              {"Body & exterior"}
            </button>{" "}
            <button
              type="button"
              onClick={v.f2}
              style={{
                flex: "0 0 auto",
                height: "60px",
                padding: "0 26px 0 20px",
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                border: "0",
                borderRadius: "999px",
                background: v.fb2,
                color: v.fc2,
                font: "inherit",
                fontSize: "16px",
                fontWeight: "500",
                cursor: "pointer",
                transition: "background .2s",
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3" /><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" /></svg>
              Mechanical
            </button>{" "}
            <button
              type="button"
              onClick={v.f3}
              style={{
                flex: "0 0 auto",
                height: "60px",
                padding: "0 26px 0 20px",
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                border: "0",
                borderRadius: "999px",
                background: v.fb3,
                color: v.fc3,
                font: "inherit",
                fontSize: "16px",
                fontWeight: "500",
                cursor: "pointer",
                transition: "background .2s",
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M13 3L5 13h6l-1 8 8-10h-6z" /></svg>
              {"Interior & electrical"}
            </button>{" "}
            <span
              style={{
                marginLeft: "auto",
                padding: "0 12px",
                fontSize: "14px",
                color: "#5b6470",
                whiteSpace: "nowrap",
              }}
            >
              {v.countLabel}
            </span>{" "}
          </div>{" "}
        </section>{" "}
        <section style={{ maxWidth: "var(--page-max)", margin: "0 auto", padding: "40px 24px 0" }}>
          <div className="cc-grid">
            {CATEGORY_CARDS.map((c, i) =>
              v["show" + i] ? (
                <article key={c.name} className="cc-card">
                  <Link href="/categories/lights" className="cc-media" tabIndex={-1} aria-hidden="true">
                    <img src={c.img} alt="" loading="lazy" decoding="async" style={c.pos ? { objectPosition: c.pos } : undefined} />
                  </Link>
                  <button type="button" className="cc-heart" aria-label={`Save: ${c.name}`}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 20.5s-7.5-4.4-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.8-7.5 10.2-7.5 10.2z" />
                    </svg>
                  </button>
                  <div className="cc-body">
                    <h3 className="cc-title">
                      <Link href="/categories/lights">{c.name}</Link>
                    </h3>
                    <p className="cc-desc">{c.desc}</p>
                    <div className="cc-foot">
                      <span className="cc-price">
                        <small>From</small>
                        {c.price}
                      </span>
                      <Link href="/categories/lights" className="cc-btn" aria-label={`Shop ${c.name}`}>
                        Shop
                      </Link>
                    </div>
                  </div>
                </article>
              ) : null,
            )}
          </div>{" "}
        </section>{" "}
        <section className="area" aria-labelledby="area-title">
          <div className="area-head">
            <span className="area-eyebrow">Shop by area</span>
            <h2 id="area-title" className="area-title">
              Tap where the part goes
            </h2>
            <p className="area-sub">Pick a point on the 4x4, or an area from the list, to see the parts we stock for it.</p>
          </div>
          <div className="area-layout">
            <ol className="area-acc">
              {AREAS.map((area, i) => {
                const on = Number(v.zNum || 1) === i + 1;
                return (
                  <li key={area.name} className={on ? "area-item is-on" : "area-item"}>
                    <button type="button" className="area-item-head" aria-expanded={on} onClick={v["z" + i]}>
                      <span className="area-item-num">{String(i + 1).padStart(2, "0")}</span>
                      <span className="area-item-name">{area.name}</span>
                      <svg className="area-item-chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </button>
                    {on ? (
                      <div className="area-item-body">
                        <p className="area-desc">{v.zDesc}</p>
                        <ul className="area-parts">
                          {[v.zl0, v.zl1, v.zl2, v.zl3].map((label, k) => (
                            <li key={k}>
                              <Link href="/shop">{label}</Link>
                            </li>
                          ))}
                        </ul>
                        <Link href="/shop" className="area-cta">
                          {`Shop ${v.zTitle ?? area.name} parts`}
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M5 12h14M13 6l6 6-6 6" />
                          </svg>
                        </Link>
                      </div>
                    ) : null}
                  </li>
                );
              })}
            </ol>
            <div className="area-stage">
              {/* Photo from Pexels (17791185). The box keeps the photo's own ratio so the points stay on the parts. */}
              <div className="area-photo">
                <img src="/assets/categories/area-4x4.jpg" alt="Side view of a 4x4 pickup" loading="lazy" decoding="async" />
                {AREAS.map((area, i) => {
                  const on = Number(v.zNum || 1) === i + 1;
                  return (
                    <button
                      key={area.name}
                      type="button"
                      className={on ? "area-spot is-on" : "area-spot"}
                      style={{ left: area.x, top: area.y }}
                      aria-label={area.name}
                      aria-pressed={on}
                      onClick={v["z" + i]}
                    >
                      <span className="area-spot-dot" aria-hidden="true">
                        {i + 1}
                      </span>
                      {on ? <span className="area-spot-name">{area.name}</span> : null}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>{" "}
        <MakesCarousel />{" "}
        <HelpBand image="/assets/cta/desert.jpg" />{" "}
        <SiteFooter />
      </div>{" "}
    </>
  );
}
