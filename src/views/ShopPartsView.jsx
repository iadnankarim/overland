"use client";
// Generated from overland4x4-prototype/shop-parts.html — same markup, styles and behaviour as the prototype.
import Link from "next/link";
import SiteFooter from "@/components/layout/SiteFooter";
import { ShopPagination, SortSelect, VehicleSelects } from "@/components/shop/shop-controls";
import { DCLogic, useDC } from "@/proto/runtime";

// Products on the shop page (sample data; prices and stock are placeholders to replace with real
// stock). Photos from Pexels, see public/assets/products: headlight 16352272 · taillight 9754665 ·
// mirror 7540400 · radiator 34351909 · engine 11455717 · gearbox (transfer) 28721763 · struts 11532598
// · bullbar 15279986 · wheels 244553 · brakes 34277926; diffs and tyre reuse the category photos.
const SHOP_PRODUCTS = [
  { img: "/assets/products/headlight.jpg", badge: "Checked", fits: "Hilux 2016–2020", title: "Headlight assembly, left side", ship: true, price: "$180", stock: 1 },
  { img: "/assets/products/taillight.jpg", badge: "Checked", fits: "Hilux 2015–2020", title: "Tail light, right side", ship: true, price: "$95", stock: 2 },
  { img: "/assets/products/mirror.jpg", badge: "Minor marks", fits: "Hilux 2018–2020", title: "Side mirror, power fold, right", ship: true, price: "$140", stock: 1 },
  { img: "/assets/products/radiator.jpg", badge: "Checked", fits: "Hilux 2.8L diesel", title: "Radiator with fan shroud", ship: true, price: "$240", stock: 2 },
  { img: "/assets/products/engine.jpg", badge: "Tested", fits: "Hilux · Prado · Fortuner", title: "2.8L diesel engine (1GD)", ship: false, price: "$4,800", stock: 1 },
  { img: "/assets/products/transfer.jpg", badge: "Tested", fits: "Hilux 2015–2020", title: "6-speed manual gearbox", ship: false, price: "$1,450", stock: 1 },
  { img: "/assets/products/struts.jpg", badge: "Pair", fits: "Hilux 2015–2020", title: "Front coil-over struts", ship: true, price: "$520", stock: 3 },
  { img: "/assets/products/bullbar.jpg", badge: "Checked", fits: "Hilux 2015–2020", title: "Steel bull bar with lights", ship: false, price: "$690", stock: 1 },
  { img: "/assets/products/wheels.jpg", badge: "Set of 4", fits: "Hilux 2015–2022", title: '17" alloy wheels with tyres', ship: true, price: "$1,100", stock: 2 },
  { img: "/assets/categories/diffs.jpg", badge: "Checked", fits: "Hilux 2015–2020", title: "Rear diff assembly", ship: false, price: "$780", stock: 1 },
  { img: "/assets/categories/wheels.jpg", badge: "Tested", fits: "Hilux · LandCruiser", title: "Off-road tyre, 265/70R17", ship: true, price: "$210", stock: 4 },
  { img: "/assets/products/brakes.jpg", badge: "Checked", fits: "Hilux 2015–2020", title: "Front brake disc and caliper", ship: true, price: "$320", stock: 2 },
];

class ShopPartsLogic extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { cat: 0, cond: 0, view: "grid", cart: 0, toast: false };
  }
  componentWillUnmount() {
    if (this.tt) clearTimeout(this.tt);
  }
  renderVals() {
    const st = this.state || {};
    const v = {};
    for (let k = 0; k < 9; k++) {
      v["k" + k] = () => this.setState({ cat: k });
      v["kb" + k] = st.cat === k ? "#1b1f24" : "transparent";
      v["kf" + k] = st.cat === k ? "#ffffff" : "#1b1f24";
    }
    for (let k = 0; k < 3; k++) {
      const on = st.cond === k;
      v["c" + k] = () => this.setState({ cond: on ? -1 : k });
      v["cbg" + k] = on ? "#dbe7f7" : "#ffffff";
      v["cbd" + k] = on ? "#2b6cc4" : "#c9ced6";
      v["cfg" + k] = on ? "#1b4f99" : "#1b1f24";
    }
    const list = st.view === "list";
    return {
      ...v,
      cart: String(st.cart || 0),
      toast: !!st.toast,
      add: () => {
        this.setState({ cart: (this.state.cart || 0) + 1, toast: true });
        if (this.tt) clearTimeout(this.tt);
        this.tt = setTimeout(() => this.setState({ toast: false }), 1800);
      },
      viewCls: list ? "list" : "",
      gridView: () => this.setState({ view: "grid" }),
      listView: () => this.setState({ view: "list" }),
      gBg: list ? "transparent" : "#1b1f24",
      gFg: list ? "#5b6470" : "#ffffff",
      lBg: list ? "#1b1f24" : "transparent",
      lFg: list ? "#ffffff" : "#5b6470",
    };
  }
}

export default function ShopPartsView() {
  const v = useDC(ShopPartsLogic);
  return (
    <>
      <div style={{ width: "100%", background: "#f1f3f6" }}>
        <section aria-label="Shop parts" style={{ padding: "16px 16px 0" }}>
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
              src="/assets/hero-mountain.svg"
              alt=""
              style={{
                position: "absolute",
                inset: "0",
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "60% 70%",
                opacity: "0.55",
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
                <Link
                  href="/shop"
                  className="navlink"
                  aria-current="page"
                >
                  Shop parts
                </Link>{" "}
                <Link href="/categories" className="navlink">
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
                <button
                  type="button"
                  aria-label="Search"
                  className="glass"
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "999px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#ffffff",
                    cursor: "pointer",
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
                    <circle cx="11" cy="11" r="7" />
                    <path d="M20 20l-4-4" />
                  </svg>
                </button>{" "}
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
                  <span style={{ color: "#ffffff" }}>Shop parts</span>
                </nav>{" "}
                <span className="sp-eyebrow">
                  <i aria-hidden="true" />
                  Every part checked and photographed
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
                  Shop parts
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
                  Genuine used parts, checked and photographed. Pick your vehicle to see only what fits.
                </p>{" "}
                <form
                  role="search"
                  style={{
                    marginTop: "8px",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "8px",
                    borderRadius: "999px",
                    background: "#ffffff",
                    maxWidth: "640px",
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
                  <label htmlFor="sp-q" style={{ position: "absolute", left: "-9999px" }}>
                    Search parts
                  </label>{" "}
                  <input
                    id="sp-q"
                    type="search"
                    placeholder="Search by part name or part number"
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
                      padding: "0 26px",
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
                  {["Headlights", "Alloy wheels", "Bull bars", "Gearboxes", "Fog lights"].map((t) => (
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
          style={{ position: "relative", zIndex: "5", maxWidth: "var(--page-max)", margin: "-48px auto 0", padding: "0 24px" }}
        >
          <div
            className="noscroll"
            style={{
              background: "#ffffff",
              borderRadius: "32px",
              padding: "16px",
              boxShadow: "0 24px 64px rgba(15,18,22,0.12)",
              display: "flex",
              gap: "6px",
              overflowX: "auto",
            }}
          >
            <button
              type="button"
              className="catchip"
              onClick={v.k0}
              style={{
                flex: "1 0 auto",
                height: "64px",
                padding: "0 16px 0 8px",
                border: "0",
                borderRadius: "999px",
                background: v.kb0,
                color: v.kf0,
                font: "inherit",
                fontSize: "16px",
                fontWeight: "500",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                cursor: "pointer",
              }}
            >
              <span
                style={{
                  width: "46px",
                  height: "46px",
                  borderRadius: "999px",
                  background: "rgba(255,255,255,0.18)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flex: "none",
                }}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <rect x="4" y="4" width="7" height="7" rx="2" />
                  <rect x="13" y="4" width="7" height="7" rx="2" />
                  <rect x="4" y="13" width="7" height="7" rx="2" />
                  <rect x="13" y="13" width="7" height="7" rx="2" />
                </svg>
              </span>
              All parts
            </button>{" "}
            <button
              type="button"
              className="catchip"
              onClick={v.k1}
              style={{
                flex: "1 0 auto",
                height: "64px",
                padding: "0 16px 0 8px",
                border: "0",
                borderRadius: "999px",
                background: v.kb1,
                color: v.kf1,
                font: "inherit",
                fontSize: "16px",
                fontWeight: "500",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                cursor: "pointer",
              }}
            >
              <span
                style={{
                  width: "46px",
                  height: "46px",
                  borderRadius: "999px",
                  background: "#f1f3f6",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flex: "none",
                }}
              >
                <img
                  src="/assets/part-headlight.svg"
                  alt=""
                  style={{ width: "34px", height: "34px", objectFit: "contain" }}
                />
              </span>
              Lights
            </button>{" "}
            <button
              type="button"
              className="catchip"
              onClick={v.k2}
              style={{
                flex: "1 0 auto",
                height: "64px",
                padding: "0 16px 0 8px",
                border: "0",
                borderRadius: "999px",
                background: v.kb2,
                color: v.kf2,
                font: "inherit",
                fontSize: "16px",
                fontWeight: "500",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                cursor: "pointer",
              }}
            >
              <span
                style={{
                  width: "46px",
                  height: "46px",
                  borderRadius: "999px",
                  background: "#f1f3f6",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flex: "none",
                }}
              >
                <img
                  src="/assets/part-bullbar.svg"
                  alt=""
                  style={{ width: "34px", height: "34px", objectFit: "contain" }}
                />
              </span>
              {"Body & bull bars"}
            </button>{" "}
            <button
              type="button"
              className="catchip"
              onClick={v.k3}
              style={{
                flex: "1 0 auto",
                height: "64px",
                padding: "0 16px 0 8px",
                border: "0",
                borderRadius: "999px",
                background: v.kb3,
                color: v.kf3,
                font: "inherit",
                fontSize: "16px",
                fontWeight: "500",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                cursor: "pointer",
              }}
            >
              <span
                style={{
                  width: "46px",
                  height: "46px",
                  borderRadius: "999px",
                  background: "#f1f3f6",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flex: "none",
                }}
              >
                <img
                  src="/assets/part-engine.svg"
                  alt=""
                  style={{ width: "34px", height: "34px", objectFit: "contain" }}
                />
              </span>
              Engines
            </button>{" "}
            <button
              type="button"
              className="catchip"
              onClick={v.k4}
              style={{
                flex: "1 0 auto",
                height: "64px",
                padding: "0 16px 0 8px",
                border: "0",
                borderRadius: "999px",
                background: v.kb4,
                color: v.kf4,
                font: "inherit",
                fontSize: "16px",
                fontWeight: "500",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                cursor: "pointer",
              }}
            >
              <span
                style={{
                  width: "46px",
                  height: "46px",
                  borderRadius: "999px",
                  background: "#f1f3f6",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flex: "none",
                }}
              >
                <img
                  src="/assets/part-radiator.svg"
                  alt=""
                  style={{ width: "34px", height: "34px", objectFit: "contain" }}
                />
              </span>
              Cooling
            </button>{" "}
            <button
              type="button"
              className="catchip"
              onClick={v.k5}
              style={{
                flex: "1 0 auto",
                height: "64px",
                padding: "0 16px 0 8px",
                border: "0",
                borderRadius: "999px",
                background: v.kb5,
                color: v.kf5,
                font: "inherit",
                fontSize: "16px",
                fontWeight: "500",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                cursor: "pointer",
              }}
            >
              <span
                style={{
                  width: "46px",
                  height: "46px",
                  borderRadius: "999px",
                  background: "#f1f3f6",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flex: "none",
                }}
              >
                <img
                  src="/assets/part-gearbox.svg"
                  alt=""
                  style={{ width: "34px", height: "34px", objectFit: "contain" }}
                />
              </span>
              Gearbox
            </button>{" "}
            <button
              type="button"
              className="catchip"
              onClick={v.k6}
              style={{
                flex: "1 0 auto",
                height: "64px",
                padding: "0 16px 0 8px",
                border: "0",
                borderRadius: "999px",
                background: v.kb6,
                color: v.kf6,
                font: "inherit",
                fontSize: "16px",
                fontWeight: "500",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                cursor: "pointer",
              }}
            >
              <span
                style={{
                  width: "46px",
                  height: "46px",
                  borderRadius: "999px",
                  background: "#f1f3f6",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flex: "none",
                }}
              >
                <img
                  src="/assets/part-suspension.svg"
                  alt=""
                  style={{ width: "34px", height: "34px", objectFit: "contain" }}
                />
              </span>
              Suspension
            </button>{" "}
            <button
              type="button"
              className="catchip"
              onClick={v.k7}
              style={{
                flex: "1 0 auto",
                height: "64px",
                padding: "0 16px 0 8px",
                border: "0",
                borderRadius: "999px",
                background: v.kb7,
                color: v.kf7,
                font: "inherit",
                fontSize: "16px",
                fontWeight: "500",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                cursor: "pointer",
              }}
            >
              <span
                style={{
                  width: "46px",
                  height: "46px",
                  borderRadius: "999px",
                  background: "#f1f3f6",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flex: "none",
                }}
              >
                <img
                  src="/assets/part-wheel.svg"
                  alt=""
                  style={{ width: "34px", height: "34px", objectFit: "contain" }}
                />
              </span>
              Wheels
            </button>{" "}
            <button
              type="button"
              className="catchip"
              onClick={v.k8}
              style={{
                flex: "1 0 auto",
                height: "64px",
                padding: "0 16px 0 8px",
                border: "0",
                borderRadius: "999px",
                background: v.kb8,
                color: v.kf8,
                font: "inherit",
                fontSize: "16px",
                fontWeight: "500",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                cursor: "pointer",
              }}
            >
              <span
                style={{
                  width: "46px",
                  height: "46px",
                  borderRadius: "999px",
                  background: "#f1f3f6",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flex: "none",
                }}
              >
                <img
                  src="/assets/part-mirror.svg"
                  alt=""
                  style={{ width: "34px", height: "34px", objectFit: "contain" }}
                />
              </span>
              Mirrors
            </button>{" "}
          </div>{" "}
        </section>{" "}
        <section
          style={{
            maxWidth: "var(--page-max)",
            margin: "0 auto",
            padding: "40px 24px 0",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-start",
            gap: "24px",
          }}
        >
          <aside
            aria-label="Filters"
            style={{ flex: "1 1 280px", maxWidth: "100%", display: "flex", flexDirection: "column", gap: "16px" }}
          >
            <form
              style={{
                background: "#ffffff",
                borderRadius: "28px",
                padding: "24px",
                display: "flex",
                flexDirection: "column",
                gap: "24px",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h2 style={{ margin: "0", fontSize: "20px", fontWeight: "700" }}>Filters</h2>{" "}
                <button
                  type="button"
                  style={{
                    border: "0",
                    background: "none",
                    color: "#2360b8",
                    font: "inherit",
                    fontSize: "14px",
                    fontWeight: "500",
                    cursor: "pointer",
                    padding: "8px 0",
                  }}
                >
                  Clear all
                </button>{" "}
              </div>{" "}
              <fieldset
                style={{
                  border: "0",
                  margin: "0",
                  padding: "0",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                <legend
                  style={{ fontSize: "14px", fontWeight: "500", color: "#5b6470", marginBottom: "10px", padding: "0" }}
                >
                  Vehicle
                </legend>{" "}
                <VehicleSelects />
              </fieldset>{" "}
              <fieldset
                style={{
                  border: "0",
                  margin: "0",
                  padding: "0",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                <legend
                  style={{ fontSize: "14px", fontWeight: "500", color: "#5b6470", marginBottom: "10px", padding: "0" }}
                >
                  Part type
                </legend>{" "}
                <label className="chk">
                  <input type="checkbox" defaultChecked />
                  {"Body & bull bars"}
                </label>{" "}
                <label className="chk">
                  <input type="checkbox" defaultChecked />
                  Lights
                </label>{" "}
                <label className="chk">
                  <input type="checkbox" defaultChecked />
                  {"Engine & cooling"}
                </label>{" "}
                <label className="chk">
                  <input type="checkbox" defaultChecked />
                  {"Gearbox & drivetrain"}
                </label>{" "}
                <label className="chk">
                  <input type="checkbox" defaultChecked />
                  {"Suspension & wheels"}
                </label>{" "}
                <label className="chk">
                  <input type="checkbox" />
                  {"Interior & electrical"}
                </label>{" "}
              </fieldset>{" "}
              <fieldset style={{ border: "0", margin: "0", padding: "0" }}>
                <legend
                  style={{ fontSize: "14px", fontWeight: "500", color: "#5b6470", marginBottom: "12px", padding: "0" }}
                >
                  Condition
                </legend>{" "}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  <button
                    type="button"
                    onClick={v.c0}
                    style={{
                      height: "38px",
                      padding: "0 14px",
                      borderRadius: "999px",
                      border: `1px solid ${v.cbd0 ?? ""}`,
                      background: v.cbg0,
                      color: v.cfg0,
                      font: "inherit",
                      fontSize: "14px",
                      fontWeight: "500",
                      cursor: "pointer",
                    }}
                  >
                    Checked
                  </button>{" "}
                  <button
                    type="button"
                    onClick={v.c1}
                    style={{
                      height: "38px",
                      padding: "0 14px",
                      borderRadius: "999px",
                      border: `1px solid ${v.cbd1 ?? ""}`,
                      background: v.cbg1,
                      color: v.cfg1,
                      font: "inherit",
                      fontSize: "14px",
                      fontWeight: "500",
                      cursor: "pointer",
                    }}
                  >
                    Tested
                  </button>{" "}
                  <button
                    type="button"
                    onClick={v.c2}
                    style={{
                      height: "38px",
                      padding: "0 14px",
                      borderRadius: "999px",
                      border: `1px solid ${v.cbd2 ?? ""}`,
                      background: v.cbg2,
                      color: v.cfg2,
                      font: "inherit",
                      fontSize: "14px",
                      fontWeight: "500",
                      cursor: "pointer",
                    }}
                  >
                    Minor marks
                  </button>{" "}
                </div>{" "}
              </fieldset>{" "}
              <fieldset
                style={{
                  border: "0",
                  margin: "0",
                  padding: "0",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                <legend
                  style={{ fontSize: "14px", fontWeight: "500", color: "#5b6470", marginBottom: "10px", padding: "0" }}
                >
                  Price
                </legend>{" "}
                <label htmlFor="sp-price" style={{ position: "absolute", left: "-9999px" }}>
                  Maximum price
                </label>{" "}
                <input
                  id="sp-price"
                  type="range"
                  min="0"
                  max="100"
                  defaultValue="70"
                  style={{ width: "100%", accentColor: "#2b6cc4" }}
                />{" "}
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "14px", color: "#5b6470" }}>
                  <span>[MIN]</span>
                  <span>[MAX]</span>
                </div>{" "}
              </fieldset>{" "}
              <fieldset
                style={{
                  border: "0",
                  margin: "0",
                  padding: "0",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                <legend
                  style={{ fontSize: "14px", fontWeight: "500", color: "#5b6470", marginBottom: "10px", padding: "0" }}
                >
                  Delivery
                </legend>{" "}
                <label className="chk">
                  <input type="checkbox" defaultChecked />
                  Ships nationwide
                </label>{" "}
                <label className="chk">
                  <input type="checkbox" defaultChecked />
                  {"Click & collect"}
                </label>{" "}
                <label className="chk">
                  <input type="checkbox" />
                  Fitting available
                </label>{" "}
              </fieldset>{" "}
            </form>{" "}
            <a
              href="#"
              style={{
                borderRadius: "28px",
                background: "#0f1216",
                color: "#ffffff",
                textDecoration: "none",
                padding: "24px",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              <span
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "16px",
                  background: "#3fa34d",
                  color: "#1b1f24",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z" />
                </svg>
              </span>{" "}
              <span style={{ fontSize: "18px", fontWeight: "500" }}>Can’t find your part?</span>{" "}
              <span style={{ fontSize: "15px", lineHeight: "1.5", color: "#aab2bd" }}>
                Most stock is still on the vehicles. WhatsApp us a photo and we’ll check the yard.
              </span>{" "}
            </a>{" "}
          </aside>{" "}
          <div style={{ flex: "999 1 560px", minWidth: "0", display: "flex", flexDirection: "column", gap: "20px" }}>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "12px",
              }}
            >
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px" }}>
                <h2 style={{ margin: "0", fontSize: "22px", fontWeight: "700" }}>Parts for your Hilux</h2>{" "}
                <span style={{ fontSize: "15px", color: "#5b6470" }}>12 shown</span>{" "}
                {v.toast ? (
                  <>
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        height: "32px",
                        padding: "0 12px",
                        borderRadius: "999px",
                        background: "#3fa34d",
                        color: "#1b1f24",
                        fontSize: "14px",
                        fontWeight: "500",
                      }}
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M5 12l5 5 9-10" />
                      </svg>
                      Added to cart
                    </span>{" "}
                  </>
                ) : null}{" "}
              </div>{" "}
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <SortSelect />
                <div style={{ display: "flex", padding: "4px", borderRadius: "999px", background: "#ffffff" }}>
                  <button
                    type="button"
                    aria-label="Grid view"
                    onClick={v.gridView}
                    style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "999px",
                      border: "0",
                      background: v.gBg,
                      color: v.gFg,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                    }}
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <rect x="4" y="4" width="7" height="7" rx="2" />
                      <rect x="13" y="4" width="7" height="7" rx="2" />
                      <rect x="4" y="13" width="7" height="7" rx="2" />
                      <rect x="13" y="13" width="7" height="7" rx="2" />
                    </svg>
                  </button>{" "}
                  <button
                    type="button"
                    aria-label="List view"
                    onClick={v.listView}
                    style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "999px",
                      border: "0",
                      background: v.lBg,
                      color: v.lFg,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                    }}
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      aria-hidden="true"
                    >
                      <path d="M9 6h11M9 12h11M9 18h11" />
                      <circle cx="4.5" cy="6" r="1.2" />
                      <circle cx="4.5" cy="12" r="1.2" />
                      <circle cx="4.5" cy="18" r="1.2" />
                    </svg>
                  </button>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "12px",
                padding: "14px 18px",
                borderRadius: "20px",
                background: "#e9f5eb",
              }}
            >
              <span
                style={{
                  width: "32px",
                  height: "32px",
                  borderRadius: "999px",
                  background: "#3fa34d",
                  color: "#ffffff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flex: "none",
                }}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
              </span>{" "}
              <span style={{ flex: "1", minWidth: "220px", fontSize: "15px", color: "#1b1f24" }}>
                {"Showing only parts that fit your "}
                <b style={{ fontWeight: "500" }}>2018 Toyota Hilux</b>. We’ve saved it to your garage for next time.
              </span>{" "}
              <Link href="/" style={{ fontSize: "14px", fontWeight: "500" }}>
                Change vehicle
              </Link>{" "}
            </div>{" "}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              <span className="fchip">
                2018 Toyota Hilux
                <button type="button" aria-label="Remove vehicle filter">
                  ✕
                </button>
              </span>{" "}
              <span className="fchip">
                Ships nationwide
                <button type="button" aria-label="Remove delivery filter">
                  ✕
                </button>
              </span>{" "}
              <span className="fchip">
                {"Click & collect"}
                <button type="button" aria-label="Remove collect filter">
                  ✕
                </button>
              </span>{" "}
            </div>{" "}
            <div className={`pgrid ${v.viewCls ?? ""}`}>
              {SHOP_PRODUCTS.slice(0, 8).map((p) => (
                <article key={p.title} className="pcard pc-card sp-card">
                  <Link href="/part-details" className="pimg pc-media" tabIndex={-1} aria-hidden="true">
                    <img src={p.img} alt="" loading="lazy" decoding="async" draggable={false} />
                    <span className="pc-badge">{p.badge}</span>
                  </Link>
                  <button type="button" className="pc-heart" aria-label={`Save: ${p.title}`}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 20.5s-7.5-4.4-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.8-7.5 10.2-7.5 10.2z" />
                    </svg>
                  </button>
                  <div className="pbody">
                    <div className="pc-info">
                      <span className="sp-fits">{p.fits}</span>
                      <h3 className="pc-title">
                        <Link href="/part-details">{p.title}</Link>
                      </h3>
                      <span className="sp-ship">
                        {p.ship ? (
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M3 6h11v10H3zM14 10h4l3 3v3h-7" />
                            <circle cx="7" cy="18" r="2" />
                            <circle cx="17" cy="18" r="2" />
                          </svg>
                        ) : (
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z" />
                            <circle cx="12" cy="9" r="2.5" />
                          </svg>
                        )}
                        {p.ship ? "Ships nationwide" : "Click & collect"}
                      </span>
                    </div>
                    <div className="pc-foot">
                      <div className="pc-price">
                        <strong>{p.price}</strong>
                        <span className="pc-stock">In stock: {p.stock}</span>
                      </div>
                      <button type="button" className="pc-btn" onClick={v.add} aria-label={`Add to cart: ${p.title}`}>
                        Add to cart
                      </button>
                    </div>
                  </div>
                </article>
              ))}
              <div
                className="shop-promo"
                style={{
                  borderRadius: "28px",
                  background: "#2b6cc4",
                  color: "#ffffff",
                  padding: "28px 32px",
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "20px",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{ display: "flex", flexDirection: "column", gap: "6px", position: "relative", zIndex: "1" }}
                >
                  <span style={{ fontSize: "24px", fontWeight: "700", letterSpacing: "-0.5px" }}>Need it fitted?</span>{" "}
                  <span style={{ fontSize: "16px", color: "#dbe7f7" }}>
                    Our on-site workshop can fit it. Add fitting at checkout and bring your vehicle to the yard.
                  </span>{" "}
                </div>{" "}
                <Link
                  href="/fitting"
                  style={{
                    position: "relative",
                    zIndex: "1",
                    height: "52px",
                    padding: "0 24px",
                    borderRadius: "999px",
                    background: "#ffffff",
                    color: "#2360b8",
                    textDecoration: "none",
                    fontWeight: "500",
                    display: "inline-flex",
                    alignItems: "center",
                  }}
                >
                  How fitting works
                </Link>{" "}
                <img
                  src="/assets/part-wheel.svg"
                  alt=""
                  style={{ position: "absolute", right: "200px", top: "-40px", width: "180px", opacity: "0.25" }}
                />{" "}
              </div>{" "}
              {SHOP_PRODUCTS.slice(8).map((p) => (
                <article key={p.title} className="pcard pc-card sp-card">
                  <Link href="/part-details" className="pimg pc-media" tabIndex={-1} aria-hidden="true">
                    <img src={p.img} alt="" loading="lazy" decoding="async" draggable={false} />
                    <span className="pc-badge">{p.badge}</span>
                  </Link>
                  <button type="button" className="pc-heart" aria-label={`Save: ${p.title}`}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 20.5s-7.5-4.4-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.8-7.5 10.2-7.5 10.2z" />
                    </svg>
                  </button>
                  <div className="pbody">
                    <div className="pc-info">
                      <span className="sp-fits">{p.fits}</span>
                      <h3 className="pc-title">
                        <Link href="/part-details">{p.title}</Link>
                      </h3>
                      <span className="sp-ship">
                        {p.ship ? (
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M3 6h11v10H3zM14 10h4l3 3v3h-7" />
                            <circle cx="7" cy="18" r="2" />
                            <circle cx="17" cy="18" r="2" />
                          </svg>
                        ) : (
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z" />
                            <circle cx="12" cy="9" r="2.5" />
                          </svg>
                        )}
                        {p.ship ? "Ships nationwide" : "Click & collect"}
                      </span>
                    </div>
                    <div className="pc-foot">
                      <div className="pc-price">
                        <strong>{p.price}</strong>
                        <span className="pc-stock">In stock: {p.stock}</span>
                      </div>
                      <button type="button" className="pc-btn" onClick={v.add} aria-label={`Add to cart: ${p.title}`}>
                        Add to cart
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>{" "}
            <ShopPagination />
          </div>{" "}
        </section>{" "}
        <section style={{ maxWidth: "var(--page-max)", margin: "0 auto", padding: "112px 24px 0" }}>
          <div
            style={{
              borderRadius: "32px",
              background: "#dbe7f7",
              padding: "48px",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "24px",
            }}
          >
            <div style={{ maxWidth: "620px" }}>
              <h2
                style={{
                  margin: "0",
                  fontSize: "clamp(28px, 3vw, 40px)",
                  fontWeight: "700",
                  letterSpacing: "-1px",
                  lineHeight: "1.15",
                }}
              >
                Can’t find your part?
              </h2>{" "}
              <p style={{ margin: "12px 0 0", fontSize: "18px", lineHeight: "1.55", color: "#3a3f47" }}>
                Most of our stock is still on the vehicles. Send a photo and we’ll check the yard for you.
              </p>{" "}
            </div>{" "}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
              <a
                href="#"
                style={{
                  height: "60px",
                  padding: "0 28px",
                  borderRadius: "999px",
                  background: "#1b1f24",
                  color: "#ffffff",
                  textDecoration: "none",
                  fontWeight: "500",
                  fontSize: "17px",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#3fa34d"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z" />
                </svg>
                Chat on WhatsApp
              </a>{" "}
              <a
                href="#"
                style={{
                  height: "60px",
                  padding: "0 28px",
                  borderRadius: "999px",
                  background: "#ffffff",
                  color: "#1b1f24",
                  textDecoration: "none",
                  fontWeight: "500",
                  fontSize: "17px",
                  display: "inline-flex",
                  alignItems: "center",
                }}
              >
                Call [PHONE]
              </a>{" "}
            </div>{" "}
          </div>{" "}
        </section>
        <SiteFooter />
      </div>{" "}
    </>
  );
}
