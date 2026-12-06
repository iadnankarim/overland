"use client";
// Generated from overland4x4-prototype/part-details.html — same markup, styles and behaviour as the prototype.
import Link from "next/link";
import SiteFooter from "@/components/layout/SiteFooter";
import HelpBand from "@/components/layout/HelpBand";
import PartDetails from "@/components/product/PartDetails";
import HeaderSearch from "@/components/layout/HeaderSearch";
import { DCLogic, useDC } from "@/proto/runtime";

class PartDetailsLogic extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { img: 0, tab: 0, added: false, saved: false, fit: false, cart: 0 };
  }
  renderVals() {
    const st = this.state || {};
    const i = st.img || 0,
      t = st.tab || 0;
    const caps = ["Front", "Angle", "Back and plug", "Lens close-up", "Taken from this Hilux"];
    const v = {};
    for (let k = 0; k < 5; k++) {
      const on = k === i;
      v["g" + k] = on ? 1 : 0;
      v["z" + k] = on ? "1" : "0.94";
      v["x" + k] = on ? "0px" : k < i ? "-40px" : "40px";
      v["i" + k] = () => this.setState({ img: k });
      v["tbd" + k] = on ? "#1b1f24" : "transparent";
      v["tbg" + k] = on ? "#ffffff" : "rgba(255,255,255,0.55)";
    }
    for (let k = 0; k < 4; k++) {
      v["t" + k] = () => this.setState({ tab: k });
      v["tb" + k] = t === k ? "#1b1f24" : "transparent";
      v["tc" + k] = t === k ? "#ffffff" : "#3a3f47";
      v["tab" + k] = t === k;
    }
    const fit = !!st.fit;
    return {
      ...v,
      num: "0" + (i + 1),
      caption: caps[i],
      prevImg: () => this.setState({ img: (i + 4) % 5 }),
      nextImg: () => this.setState({ img: (i + 1) % 5 }),
      goFitTab: () => this.setState({ tab: 2 }),
      cart: String(st.cart || 0),
      add: () => this.setState({ added: true, cart: st.added ? st.cart || 0 : (st.cart || 0) + 1 }),
      added: !!st.added,
      addLabel: st.added ? "Added to cart" : "Add to cart",
      addBg: st.added ? "#3fa34d" : "#2b6cc4",
      toggleSave: () => this.setState({ saved: !st.saved }),
      heartC: st.saved ? "#e5484d" : "#1b1f24",
      heartF: st.saved ? "#e5484d" : "none",
      toggleFit: () => this.setState({ fit: !fit }),
      swBg: fit ? "#2b6cc4" : "#c9ced6",
      swX: fit ? "25px" : "3px",
    };
  }
}

export default function PartDetailsView() {
  const v = useDC(PartDetailsLogic);
  return (
    <>
      <div style={{ width: "100%", background: "#f1f3f6" }}>
        <div style={{ background: "#0f1216" }}>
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
          </header>
        </div>{" "}
        <PartDetails v={v} />
        <HelpBand image="/assets/cta/workshop.jpg" />
        <SiteFooter />
      </div>{" "}
    </>
  );
}
