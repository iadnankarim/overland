"use client";
// Generated from overland4x4-prototype/category-lights.html — same markup, styles and behaviour as the prototype.
import Link from "next/link";
import SiteFooter from "@/components/layout/SiteFooter";
import HeaderSearch from "@/components/layout/HeaderSearch";
import HelpBand from "@/components/layout/HelpBand";
import LightsListing from "@/components/categories/LightsListing";
import { DCLogic, useDC } from "@/proto/runtime";

class CategoryLightsLogic extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { type: 0, fitOnly: false, cart: 0 };
  }
  renderVals() {
    const st = this.state || {};
    const t = st.type || 0,
      fit = !!st.fitOnly;
    const types = [1, 1, 1, 2, 2, 2, 3, 3, 4, 4, 5, 6];
    const hil = [1, 1, 0, 1, 0, 0, 1, 0, 1, 0, 1, 1];
    const names = [
      "All lights",
      "Headlights",
      "Tail lights",
      "Fog lights",
      "Indicators",
      "Light bars",
      "Driving lights",
    ];
    const v = {};
    let shown = 0;
    const per = [0, 0, 0, 0, 0, 0, 0];
    for (let k = 0; k < types.length; k++) {
      const fitsOk = !fit || hil[k] === 1;
      if (fitsOk) {
        per[0]++;
        per[types[k]]++;
      }
      const on = (t === 0 || types[k] === t) && fitsOk;
      v["it" + k] = on;
      if (on) shown++;
    }
    for (let k = 0; k < 7; k++) {
      const on = t === k;
      v["ty" + k] = () => this.setState({ type: k });
      v["tyb" + k] = on ? "#1b1f24" : "transparent";
      v["tyc" + k] = on ? "#ffffff" : "#1b1f24";
      v["tyi" + k] = on ? "#ffffff" : "#f1f3f6";
      v["tyn" + k] = String(per[k]);
    }
    return {
      ...v,
      typeTitle: names[t],
      countLabel: shown + (shown === 1 ? " item" : " items"),
      empty: shown === 0,
      toggleFit: () => this.setState({ fitOnly: !fit }),
      swBg: fit ? "#2b6cc4" : "#c9ced6",
      swX: fit ? "19px" : "3px",
      cart: String(st.cart || 0),
      add: () => this.setState({ cart: (this.state.cart || 0) + 1 }),
    };
  }
}

export default function CategoryLightsView() {
  const v = useDC(CategoryLightsLogic);
  return (
    <>
      <div style={{ width: "100%", background: "#f1f3f6" }}>
        <section aria-label="Lights" style={{ padding: "16px 16px 0" }}>
          <div
            style={{
              position: "relative",
              borderRadius: "32px",
              overflow: "hidden",
              background: "#0f1216",
              paddingBottom: "80px",
            }}
          >
            <img
              className="lt-hero-img"
              src="/assets/lights/hero.jpg"
              alt=""
              style={{
                position: "absolute",
                inset: "0",
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "50% 40%",
              }}
            />{" "}
            <div
              style={{
                position: "absolute",
                inset: "0",
                background:
                  "linear-gradient(90deg, rgba(8,10,14,0.92) 0%, rgba(8,10,14,0.6) 55%, rgba(8,10,14,0.2) 100%)",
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
            <div
              style={{
                position: "relative",
                zIndex: "2",
                maxWidth: "var(--hero-max)",
                margin: "0 auto",
                padding: "32px 32px 0",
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
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "14px",
                    color: "rgba(255,255,255,0.7)",
                  }}
                >
                  
                  <Link href="/" style={{ color: "rgba(255,255,255,0.85)", textDecoration: "none" }}>
                    Home
                  </Link>
                  <span>/</span>
                  <Link href="/categories" style={{ color: "rgba(255,255,255,0.85)", textDecoration: "none" }}>
                    Categories
                  </Link>
                  <span>/</span>
                  <span style={{ color: "#ffffff" }}>Lights</span>
                </nav>{" "}
                <h1
                  style={{
                    margin: "0",
                    fontSize: "clamp(34px, 4vw, 56px)",
                    lineHeight: "1",
                    fontWeight: "700",
                    letterSpacing: "-2px",
                  }}
                >
                  Lights
                </h1>{" "}
                <p
                  style={{
                    margin: "0",
                    fontSize: "18px",
                    lineHeight: "1.55",
                    color: "rgba(255,255,255,0.8)",
                    maxWidth: "540px",
                  }}
                >
                  Headlights, tail lights, fog lights and more. Genuine parts from 4x4s in our yard, plus driving lights
                  and light bars.
                </p>{" "}
              </div>{" "}
              
            </div>{" "}
          </div>{" "}
        </section>{" "}
        <LightsListing v={v} />
        <HelpBand image="/assets/cta/desert.jpg" />
        <SiteFooter />
      </div>{" "}
    </>
  );
}
