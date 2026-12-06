"use client";
// Generated from overland4x4-prototype/part-details.html — same markup, styles and behaviour as the prototype.
import Link from "next/link";
import SiteFooter from "@/components/layout/SiteFooter";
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
          </header>
        </div>{" "}
        <section className="split">
          <div className="galbg" aria-hidden="true" />{" "}
          <div
            style={{
              maxWidth: "1440px",
              margin: "0 auto",
              paddingLeft: "40px",
              paddingRight: "40px",
              display: "flex",
              flexWrap: "wrap",
              gap: "40px 72px",
            }}
          >
            <div
              className="gal"
              style={{
                flex: "1.25 1 600px",
                minWidth: "0",
                padding: "28px 0 40px",
                display: "flex",
                flexDirection: "column",
                gap: "18px",
              }}
            >
              <nav
                aria-label="Breadcrumb"
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  gap: "8px",
                  fontSize: "14px",
                  color: "#5b6470",
                }}
              >
                <Link
                  href="/shop"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    height: "36px",
                    padding: "0 14px 0 10px",
                    borderRadius: "999px",
                    background: "#ffffff",
                    color: "#1b1f24",
                    textDecoration: "none",
                    fontWeight: "500",
                    marginRight: "6px",
                  }}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M19 12H5M11 6l-6 6 6 6" />
                  </svg>
                  Back
                </Link>{" "}
                <Link href="/" style={{ color: "#5b6470", textDecoration: "none" }}>
                  Home
                </Link>
                <span>/</span>
                <Link href="/shop" style={{ color: "#5b6470", textDecoration: "none" }}>
                  Shop parts
                </Link>
                <span>/</span>
                <Link href="/categories/lights" style={{ color: "#5b6470", textDecoration: "none" }}>
                  Lights
                </Link>
                <span>/</span>
                <span style={{ color: "#1b1f24" }}>Headlight, left</span>{" "}
              </nav>{" "}
              <div style={{ position: "relative", height: "620px" }}>
                <img
                  src="/assets/part-headlight.svg"
                  alt="Headlight, front"
                  style={{
                    position: "absolute",
                    inset: "0",
                    margin: "auto",
                    width: "80%",
                    height: "84%",
                    objectFit: "contain",
                    opacity: v.g0,
                    transform: `scale(${v.z0 ?? ""}) translateX(${v.x0 ?? ""})`,
                    transition: "opacity .5s ease, transform .6s ease",
                    filter: "drop-shadow(0 30px 30px rgba(15,18,22,0.18))",
                  }}
                />{" "}
                <img
                  src="/assets/part-headlight-angle.svg"
                  alt="Headlight, angle"
                  style={{
                    position: "absolute",
                    inset: "0",
                    margin: "auto",
                    width: "80%",
                    height: "84%",
                    objectFit: "contain",
                    opacity: v.g1,
                    transform: `scale(${v.z1 ?? ""}) translateX(${v.x1 ?? ""})`,
                    transition: "opacity .5s ease, transform .6s ease",
                    filter: "drop-shadow(0 30px 30px rgba(15,18,22,0.18))",
                  }}
                />{" "}
                <img
                  src="/assets/part-headlight-back.svg"
                  alt="Headlight, back and plug"
                  style={{
                    position: "absolute",
                    inset: "0",
                    margin: "auto",
                    width: "80%",
                    height: "84%",
                    objectFit: "contain",
                    opacity: v.g2,
                    transform: `scale(${v.z2 ?? ""}) translateX(${v.x2 ?? ""})`,
                    transition: "opacity .5s ease, transform .6s ease",
                    filter: "drop-shadow(0 30px 30px rgba(15,18,22,0.18))",
                  }}
                />{" "}
                <img
                  src="/assets/part-headlight-detail.svg"
                  alt="Headlight, lens close-up"
                  style={{
                    position: "absolute",
                    inset: "0",
                    margin: "auto",
                    width: "86%",
                    height: "84%",
                    objectFit: "contain",
                    opacity: v.g3,
                    transform: `scale(${v.z3 ?? ""}) translateX(${v.x3 ?? ""})`,
                    transition: "opacity .5s ease, transform .6s ease",
                    filter: "drop-shadow(0 30px 30px rgba(15,18,22,0.18))",
                  }}
                />{" "}
                <img
                  src="/assets/vehicle-sand.svg"
                  alt="Headlight, taken from this hilux"
                  style={{
                    position: "absolute",
                    inset: "0",
                    margin: "auto",
                    width: "86%",
                    height: "84%",
                    objectFit: "contain",
                    opacity: v.g4,
                    transform: `scale(${v.z4 ?? ""}) translateX(${v.x4 ?? ""})`,
                    transition: "opacity .5s ease, transform .6s ease",
                    filter: "drop-shadow(0 30px 30px rgba(15,18,22,0.18))",
                  }}
                />{" "}
                <span
                  className="pill"
                  style={{ position: "absolute", top: "8px", left: "0", background: "#ffffff", color: "#1b1f24" }}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#2360b8"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
                    <circle cx="12" cy="13" r="3.5" />
                  </svg>
                  Real photos of this exact part
                </span>{" "}
                <button
                  type="button"
                  aria-label="Zoom image"
                  style={{
                    position: "absolute",
                    top: "4px",
                    right: "0",
                    width: "48px",
                    height: "48px",
                    borderRadius: "999px",
                    border: "0",
                    background: "#ffffff",
                    color: "#1b1f24",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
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
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="11" cy="11" r="7" />
                    <path d="M20 20l-4-4M11 8v6M8 11h6" />
                  </svg>
                </button>{" "}
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={v.prevImg}
                  style={{
                    position: "absolute",
                    left: "0",
                    top: "50%",
                    transform: "translateY(-50%)",
                    width: "56px",
                    height: "56px",
                    borderRadius: "999px",
                    border: "0",
                    background: "#ffffff",
                    color: "#1b1f24",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    boxShadow: "0 8px 24px rgba(15,18,22,0.10)",
                  }}
                >
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M15 6l-6 6 6 6" />
                  </svg>
                </button>{" "}
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={v.nextImg}
                  style={{
                    position: "absolute",
                    right: "0",
                    top: "50%",
                    transform: "translateY(-50%)",
                    width: "56px",
                    height: "56px",
                    borderRadius: "999px",
                    border: "0",
                    background: "#1b1f24",
                    color: "#ffffff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                  }}
                >
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M9 6l6 6-6 6" />
                  </svg>
                </button>{" "}
                <span
                  style={{
                    position: "absolute",
                    left: "0",
                    bottom: "0",
                    fontSize: "15px",
                    fontWeight: "500",
                    color: "#3a3f47",
                  }}
                >
                  <span style={{ fontSize: "28px", fontWeight: "700", color: "#1b1f24" }}>{v.num}</span>
                  {` / 05 · ${v.caption ?? ""}`}
                </span>{" "}
              </div>{" "}
              <div style={{ display: "flex", gap: "10px" }}>
                <button
                  type="button"
                  className="thumb"
                  aria-label="Show front"
                  onClick={v.i0}
                  style={{
                    flex: "1 1 0",
                    minWidth: "72px",
                    maxWidth: "120px",
                    height: "88px",
                    padding: "8px",
                    borderRadius: "18px",
                    border: `2px solid ${v.tbd0 ?? ""}`,
                    background: v.tbg0,
                    cursor: "pointer",
                  }}
                >
                  <img
                    src="/assets/part-headlight.svg"
                    alt=""
                    style={{ width: "100%", height: "100%", objectFit: "contain" }}
                  />
                </button>{" "}
                <button
                  type="button"
                  className="thumb"
                  aria-label="Show angle"
                  onClick={v.i1}
                  style={{
                    flex: "1 1 0",
                    minWidth: "72px",
                    maxWidth: "120px",
                    height: "88px",
                    padding: "8px",
                    borderRadius: "18px",
                    border: `2px solid ${v.tbd1 ?? ""}`,
                    background: v.tbg1,
                    cursor: "pointer",
                  }}
                >
                  <img
                    src="/assets/part-headlight-angle.svg"
                    alt=""
                    style={{ width: "100%", height: "100%", objectFit: "contain" }}
                  />
                </button>{" "}
                <button
                  type="button"
                  className="thumb"
                  aria-label="Show back and plug"
                  onClick={v.i2}
                  style={{
                    flex: "1 1 0",
                    minWidth: "72px",
                    maxWidth: "120px",
                    height: "88px",
                    padding: "8px",
                    borderRadius: "18px",
                    border: `2px solid ${v.tbd2 ?? ""}`,
                    background: v.tbg2,
                    cursor: "pointer",
                  }}
                >
                  <img
                    src="/assets/part-headlight-back.svg"
                    alt=""
                    style={{ width: "100%", height: "100%", objectFit: "contain" }}
                  />
                </button>{" "}
                <button
                  type="button"
                  className="thumb"
                  aria-label="Show lens close-up"
                  onClick={v.i3}
                  style={{
                    flex: "1 1 0",
                    minWidth: "72px",
                    maxWidth: "120px",
                    height: "88px",
                    padding: "8px",
                    borderRadius: "18px",
                    border: `2px solid ${v.tbd3 ?? ""}`,
                    background: v.tbg3,
                    cursor: "pointer",
                  }}
                >
                  <img
                    src="/assets/part-headlight-detail.svg"
                    alt=""
                    style={{ width: "100%", height: "100%", objectFit: "contain" }}
                  />
                </button>{" "}
                <button
                  type="button"
                  className="thumb"
                  aria-label="Show taken from this hilux"
                  onClick={v.i4}
                  style={{
                    flex: "1 1 0",
                    minWidth: "72px",
                    maxWidth: "120px",
                    height: "88px",
                    padding: "8px",
                    borderRadius: "18px",
                    border: `2px solid ${v.tbd4 ?? ""}`,
                    background: v.tbg4,
                    cursor: "pointer",
                  }}
                >
                  <img
                    src="/assets/vehicle-sand.svg"
                    alt=""
                    style={{ width: "100%", height: "100%", objectFit: "contain" }}
                  />
                </button>
              </div>{" "}
            </div>{" "}
            <div
              style={{
                flex: "1 1 440px",
                minWidth: "0",
                padding: "72px 0 40px",
                display: "flex",
                flexDirection: "column",
                gap: "22px",
              }}
            >
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                <span className="pill" style={{ background: "#e9f5eb", color: "#1b1f24" }}>
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#2f8a3b"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  Checked
                </span>{" "}
                <span className="pill" style={{ background: "#eaf0f9", color: "#1b4f99" }}>
                  1 in stock
                </span>{" "}
                <span className="pill" style={{ background: "#f1f3f6", color: "#5b6470" }}>
                  Part no. [PART NO]
                </span>{" "}
              </div>{" "}
              <h1
                style={{
                  margin: "0",
                  fontSize: "clamp(38px, 3.8vw, 60px)",
                  lineHeight: "1.02",
                  fontWeight: "700",
                  letterSpacing: "-2px",
                }}
              >
                Headlight assembly, left side
              </h1>{" "}
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  gap: "10px 18px",
                  fontSize: "16px",
                  color: "#5b6470",
                }}
              >
                <span>Toyota Hilux N80 · 2016–2020</span>
                <a
                  href="#reviews"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    color: "#1b1f24",
                    textDecoration: "none",
                  }}
                >
                  <span style={{ display: "inline-flex", gap: "1px", color: "#f08c2e" }} aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
                    </svg>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
                    </svg>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
                    </svg>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
                    </svg>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
                    </svg>
                  </span>
                  <b style={{ fontWeight: "500" }}>[4.8]</b>
                  <span className="olink">[N] reviews</span>
                </a>
              </div>{" "}
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "10px 14px" }}>
                <span style={{ fontSize: "52px", fontWeight: "700", letterSpacing: "-2px", lineHeight: "1" }}>
                  [PRICE]
                </span>
                <span style={{ fontSize: "17px", color: "#5b6470", textDecoration: "line-through" }}>
                  New [NEW PRICE]
                </span>
                <span className="pill" style={{ height: "30px", background: "#fbefe2", color: "#1b1f24" }}>
                  Save [X]%
                </span>
              </div>{" "}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  padding: "16px 0",
                  borderTop: "1px solid #e2e5ea",
                  borderBottom: "1px solid #e2e5ea",
                }}
              >
                <span
                  style={{
                    width: "44px",
                    height: "44px",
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
                    width="22"
                    height="22"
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
                <span style={{ flex: "1", display: "flex", flexDirection: "column", gap: "2px" }}>
                  <span style={{ fontSize: "17px", fontWeight: "500" }}>Fits your 2018 Toyota Hilux SR5</span>
                  <span style={{ fontSize: "14px", color: "#5b6470" }}>Matched by make, model and year</span>
                </span>{" "}
                <a href="#info" onClick={v.goFitTab} className="olink" style={{ fontSize: "14px", fontWeight: "500" }}>
                  See fitment
                </a>{" "}
              </div>{" "}
              <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.65", color: "#3a3f47" }}>
                Clear lens, all mounting tabs intact and tested working. Small scuff on the top edge, shown in photo 2.
              </p>{" "}
              <button
                type="button"
                onClick={v.toggleFit}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  padding: "0",
                  border: "0",
                  background: "transparent",
                  font: "inherit",
                  color: "#1b1f24",
                  textAlign: "left",
                  cursor: "pointer",
                }}
              >
                <span
                  style={{
                    width: "52px",
                    height: "30px",
                    borderRadius: "999px",
                    background: v.swBg,
                    position: "relative",
                    flex: "none",
                    transition: "background .2s",
                  }}
                >
                  <span
                    style={{
                      position: "absolute",
                      top: "3px",
                      left: v.swX,
                      width: "24px",
                      height: "24px",
                      borderRadius: "999px",
                      background: "#ffffff",
                      boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
                      transition: "left .2s",
                    }}
                  />
                </span>{" "}
                <span style={{ flex: "1", display: "flex", flexDirection: "column", gap: "2px" }}>
                  <span style={{ fontWeight: "500" }}>Add workshop fitting</span>
                  <span style={{ fontSize: "14px", color: "#5b6470" }}>
                    Fitted at our on-site workshop. Bring your vehicle to the yard.
                  </span>
                </span>{" "}
                <span style={{ fontWeight: "500" }}>+[PRICE]</span>{" "}
              </button>{" "}
              <div style={{ display: "flex", gap: "10px" }}>
                <button
                  type="button"
                  onClick={v.add}
                  style={{
                    flex: "1",
                    height: "68px",
                    borderRadius: "999px",
                    border: "0",
                    background: v.addBg,
                    color: "#ffffff",
                    font: "inherit",
                    fontSize: "18px",
                    fontWeight: "500",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "10px",
                    cursor: "pointer",
                    transition: "background .3s",
                    boxShadow: "0 16px 32px rgba(43,108,196,0.28)",
                  }}
                >
                  <svg
                    width="22"
                    height="22"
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
                  {v.addLabel}
                </button>{" "}
                <button
                  type="button"
                  aria-label="Save part"
                  onClick={v.toggleSave}
                  style={{
                    width: "68px",
                    height: "68px",
                    borderRadius: "999px",
                    border: "1px solid #c9ced6",
                    background: "#ffffff",
                    color: v.heartC,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    flex: "none",
                  }}
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill={v.heartF}
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
                  </svg>
                </button>{" "}
              </div>{" "}
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "10px",
                }}
              >
                <Link
                  href="/contact"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    color: "#1b1f24",
                    textDecoration: "none",
                    fontWeight: "500",
                    fontSize: "15px",
                  }}
                >
                  <svg
                    width="18"
                    height="18"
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
                  <span className="olink">Ask on WhatsApp</span>
                </Link>{" "}
                {v.added ? (
                  <>
                    <Link href="/cart" className="olink" style={{ fontWeight: "500" }}>
                      View cart →
                    </Link>
                  </>
                ) : null}{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </section>{" "}
        <section style={{ background: "#ffffff", borderBottom: "1px solid #e2e5ea" }}>
          <div
            style={{
              maxWidth: "1440px",
              margin: "0 auto",
              paddingLeft: "40px",
              paddingRight: "40px",
              display: "flex",
              flexWrap: "wrap",
            }}
          >
            <div className="fact">
              <span
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "999px",
                  background: "#eaf0f9",
                  color: "#2360b8",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flex: "none",
                }}
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 12h16M4 12l5-5M4 12l5 5" />
                </svg>
              </span>
              <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                <span style={{ fontSize: "13px", color: "#5b6470" }}>Side</span>
                <span style={{ fontSize: "17px", fontWeight: "500" }}>Left (driver view)</span>
              </span>
            </div>
            <div className="fact">
              <span
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "999px",
                  background: "#eaf0f9",
                  color: "#2360b8",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flex: "none",
                }}
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
                  <path d="M8.5 12l2.5 2.5 4.5-5" />
                </svg>
              </span>
              <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                <span style={{ fontSize: "13px", color: "#5b6470" }}>Condition</span>
                <span style={{ fontSize: "17px", fontWeight: "500" }}>{"Checked & tested"}</span>
              </span>
            </div>
            <div className="fact">
              <span
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "999px",
                  background: "#eaf0f9",
                  color: "#2360b8",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flex: "none",
                }}
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3 12V4h8l10 10-8 8z" />
                  <circle cx="7.5" cy="7.5" r="1.5" />
                </svg>
              </span>
              <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                <span style={{ fontSize: "13px", color: "#5b6470" }}>Brand</span>
                <span style={{ fontSize: "17px", fontWeight: "500" }}>Genuine Toyota</span>
              </span>
            </div>
            <div className="fact">
              <span
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "999px",
                  background: "#eaf0f9",
                  color: "#2360b8",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flex: "none",
                }}
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 12a8 8 0 1 0 2.3-5.6M4 4v4h4" />
                </svg>
              </span>
              <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                <span style={{ fontSize: "13px", color: "#5b6470" }}>Warranty</span>
                <span style={{ fontSize: "17px", fontWeight: "500" }}>[X] days</span>
              </span>
            </div>
            <div className="fact">
              <span
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "999px",
                  background: "#eaf0f9",
                  color: "#2360b8",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flex: "none",
                }}
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3 6h11v10H3zM14 10h4l3 3v3h-7" />
                  <circle cx="7" cy="18" r="2" />
                  <circle cx="17" cy="18" r="2" />
                </svg>
              </span>
              <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                <span style={{ fontSize: "13px", color: "#5b6470" }}>Ships in</span>
                <span style={{ fontSize: "17px", fontWeight: "500" }}>[X–Y] working days</span>
              </span>
            </div>
          </div>{" "}
        </section>{" "}
        <section id="info" style={{ maxWidth: "1440px", margin: "0 auto", padding: "72px 40px 0" }}>
          <div
            role="tablist"
            aria-label="Part information"
            style={{
              display: "inline-flex",
              flexWrap: "wrap",
              gap: "6px",
              padding: "6px",
              borderRadius: "999px",
              background: "#ffffff",
              marginBottom: "20px",
            }}
          >
            <button
              type="button"
              role="tab"
              onClick={v.t0}
              style={{
                height: "44px",
                padding: "0 20px",
                border: "0",
                borderRadius: "999px",
                background: v.tb0,
                color: v.tc0,
                font: "inherit",
                fontSize: "15px",
                fontWeight: "500",
                cursor: "pointer",
              }}
            >
              Description
            </button>{" "}
            <button
              type="button"
              role="tab"
              onClick={v.t1}
              style={{
                height: "44px",
                padding: "0 20px",
                border: "0",
                borderRadius: "999px",
                background: v.tb1,
                color: v.tc1,
                font: "inherit",
                fontSize: "15px",
                fontWeight: "500",
                cursor: "pointer",
              }}
            >
              Specifications
            </button>{" "}
            <button
              type="button"
              role="tab"
              onClick={v.t2}
              style={{
                height: "44px",
                padding: "0 20px",
                border: "0",
                borderRadius: "999px",
                background: v.tb2,
                color: v.tc2,
                font: "inherit",
                fontSize: "15px",
                fontWeight: "500",
                cursor: "pointer",
              }}
            >
              Fitment
            </button>{" "}
            <button
              type="button"
              role="tab"
              onClick={v.t3}
              style={{
                height: "44px",
                padding: "0 20px",
                border: "0",
                borderRadius: "999px",
                background: v.tb3,
                color: v.tc3,
                font: "inherit",
                fontSize: "15px",
                fontWeight: "500",
                cursor: "pointer",
              }}
            >
              {"Delivery & warranty"}
            </button>{" "}
          </div>{" "}
          <div style={{ background: "#ffffff", borderRadius: "28px", padding: "36px", minHeight: "260px" }}>
            {v.tab0 ? (
              <>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "40px" }}>
                  <div
                    style={{
                      flex: "2 1 420px",
                      display: "flex",
                      flexDirection: "column",
                      gap: "14px",
                      fontSize: "16px",
                      lineHeight: "1.65",
                      color: "#3a3f47",
                    }}
                  >
                    <h2 style={{ margin: "0", fontSize: "24px", fontWeight: "700", color: "#1b1f24" }}>
                      About this part
                    </h2>{" "}
                    <p style={{ margin: "0" }}>
                      Genuine left-hand headlight assembly removed from a 2018 Toyota Hilux SR5 in our yard. The lens is
                      clear with no cracks or fogging, and every mounting tab is intact.
                    </p>{" "}
                    <p style={{ margin: "0" }}>
                      We bench-tested low beam, high beam and the indicator before listing it. It plugs straight into
                      the factory loom, with no cutting or adapters.
                    </p>{" "}
                  </div>{" "}
                  <div
                    style={{
                      flex: "1 1 260px",
                      padding: "24px",
                      borderRadius: "22px",
                      background: "#f1f3f6",
                      display: "flex",
                      flexDirection: "column",
                      gap: "12px",
                    }}
                  >
                    <h3 style={{ margin: "0", fontSize: "17px", fontWeight: "500" }}>What’s included</h3>{" "}
                    <ul
                      style={{
                        margin: "0",
                        padding: "0",
                        listStyle: "none",
                        display: "flex",
                        flexDirection: "column",
                        gap: "10px",
                        fontSize: "15px",
                      }}
                    >
                      <li style={{ display: "flex", gap: "10px" }}>
                        <span style={{ color: "#3fa34d" }}>✓</span>Headlight housing and lens
                      </li>{" "}
                      <li style={{ display: "flex", gap: "10px" }}>
                        <span style={{ color: "#3fa34d" }}>✓</span>Bulbs fitted
                      </li>{" "}
                      <li style={{ display: "flex", gap: "10px" }}>
                        <span style={{ color: "#3fa34d" }}>✓</span>Wiring plug and adjusters
                      </li>{" "}
                      <li style={{ display: "flex", gap: "10px" }}>
                        <span style={{ color: "#5b6470" }}>✕</span>Mounting bolts not included
                      </li>{" "}
                    </ul>{" "}
                  </div>{" "}
                </div>{" "}
              </>
            ) : null}{" "}
            {v.tab1 ? (
              <>
                <h2 style={{ margin: "0 0 16px", fontSize: "24px", fontWeight: "700" }}>Specifications</h2>{" "}
                <dl
                  style={{
                    margin: "0",
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                    columnGap: "40px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: "16px",
                      padding: "14px 0",
                      borderBottom: "1px solid #e2e5ea",
                    }}
                  >
                    <dt style={{ color: "#5b6470" }}>Part number</dt>
                    <dd style={{ margin: "0", fontWeight: "500" }}>[PART NO]</dd>
                  </div>{" "}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: "16px",
                      padding: "14px 0",
                      borderBottom: "1px solid #e2e5ea",
                    }}
                  >
                    <dt style={{ color: "#5b6470" }}>Side</dt>
                    <dd style={{ margin: "0", fontWeight: "500" }}>Left</dd>
                  </div>{" "}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: "16px",
                      padding: "14px 0",
                      borderBottom: "1px solid #e2e5ea",
                    }}
                  >
                    <dt style={{ color: "#5b6470" }}>Brand</dt>
                    <dd style={{ margin: "0", fontWeight: "500" }}>Genuine Toyota</dd>
                  </div>{" "}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: "16px",
                      padding: "14px 0",
                      borderBottom: "1px solid #e2e5ea",
                    }}
                  >
                    <dt style={{ color: "#5b6470" }}>Condition</dt>
                    <dd style={{ margin: "0", fontWeight: "500" }}>Used · Checked</dd>
                  </div>{" "}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: "16px",
                      padding: "14px 0",
                      borderBottom: "1px solid #e2e5ea",
                    }}
                  >
                    <dt style={{ color: "#5b6470" }}>Taken from</dt>
                    <dd style={{ margin: "0", fontWeight: "500" }}>2018 Hilux SR5 · Stock [ID]</dd>
                  </div>{" "}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: "16px",
                      padding: "14px 0",
                      borderBottom: "1px solid #e2e5ea",
                    }}
                  >
                    <dt style={{ color: "#5b6470" }}>Weight</dt>
                    <dd style={{ margin: "0", fontWeight: "500" }}>[X] kg</dd>
                  </div>{" "}
                </dl>{" "}
              </>
            ) : null}{" "}
            {v.tab2 ? (
              <>
                <h2 style={{ margin: "0 0 8px", fontSize: "24px", fontWeight: "700" }}>Fits these vehicles</h2>{" "}
                <p style={{ margin: "0 0 20px", fontSize: "15px", color: "#5b6470" }}>
                  Not sure? Send us your VIN or a photo of your old part on WhatsApp and we’ll confirm.
                </p>{" "}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                  <span
                    style={{
                      padding: "10px 16px",
                      borderRadius: "999px",
                      background: "#e9f5eb",
                      fontSize: "15px",
                      fontWeight: "500",
                    }}
                  >
                    ✓ Toyota Hilux SR 2016–2020
                  </span>{" "}
                  <span
                    style={{
                      padding: "10px 16px",
                      borderRadius: "999px",
                      background: "#e9f5eb",
                      fontSize: "15px",
                      fontWeight: "500",
                    }}
                  >
                    ✓ Toyota Hilux SR5 2016–2020
                  </span>{" "}
                  <span
                    style={{
                      padding: "10px 16px",
                      borderRadius: "999px",
                      background: "#e9f5eb",
                      fontSize: "15px",
                      fontWeight: "500",
                    }}
                  >
                    ✓ Toyota Hilux Workmate 2016–2020
                  </span>{" "}
                  <span
                    style={{
                      padding: "10px 16px",
                      borderRadius: "999px",
                      background: "#f1f3f6",
                      color: "#5b6470",
                      fontSize: "15px",
                    }}
                  >
                    ✕ Not 2020+ facelift
                  </span>{" "}
                </div>{" "}
              </>
            ) : null}{" "}
            {v.tab3 ? (
              <>
                <h2 style={{ margin: "0 0 16px", fontSize: "24px", fontWeight: "700" }}>{"Delivery & warranty"}</h2>{" "}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                    gap: "16px",
                    fontSize: "15px",
                    lineHeight: "1.6",
                    color: "#3a3f47",
                  }}
                >
                  <div>
                    <b style={{ color: "#1b1f24", fontWeight: "500" }}>Delivery</b>
                    <br />
                    Packed and shipped nationwide in [X–Y] working days. Tracking sent by SMS and WhatsApp.
                  </div>{" "}
                  <div>
                    <b style={{ color: "#1b1f24", fontWeight: "500" }}>{"Click & collect"}</b>
                    <br />
                    Pick it up from the yard, Mon–Sat [HOURS]. We’ll message you when it’s ready.
                  </div>{" "}
                  <div>
                    <b style={{ color: "#1b1f24", fontWeight: "500" }}>{"Warranty & returns"}</b>
                    <br />
                    [X]-day warranty. If it doesn’t fit your vehicle, return it within [X] days.
                  </div>{" "}
                </div>{" "}
              </>
            ) : null}{" "}
          </div>{" "}
        </section>{" "}
        <section id="reviews" style={{ maxWidth: "1440px", margin: "0 auto", padding: "72px 40px 0" }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: "16px",
              marginBottom: "24px",
            }}
          >
            <h2 style={{ margin: "0", fontSize: "clamp(28px, 3vw, 40px)", fontWeight: "700", letterSpacing: "-1px" }}>
              Customer reviews
            </h2>{" "}
            <a
              href="#"
              style={{
                height: "48px",
                padding: "0 22px",
                borderRadius: "999px",
                background: "#1b1f24",
                color: "#ffffff",
                textDecoration: "none",
                fontWeight: "500",
                display: "inline-flex",
                alignItems: "center",
              }}
            >
              Write a review
            </a>{" "}
          </div>{" "}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", alignItems: "flex-start" }}>
            <div
              style={{
                flex: "1 1 300px",
                background: "#ffffff",
                borderRadius: "28px",
                padding: "28px",
                display: "flex",
                flexDirection: "column",
                gap: "14px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                <span style={{ fontSize: "56px", fontWeight: "700", letterSpacing: "-2px", lineHeight: "1" }}>
                  [4.8]
                </span>
                <span style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <span style={{ display: "inline-flex", gap: "2px", color: "#f08c2e" }} aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
                    </svg>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
                    </svg>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
                    </svg>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
                    </svg>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
                    </svg>
                  </span>
                  <span style={{ fontSize: "14px", color: "#5b6470" }}>Based on [N] reviews</span>
                </span>
              </div>{" "}
              <div style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "14px" }}>
                <span style={{ width: "28px", color: "#5b6470" }}>5★</span>
                <span
                  style={{ flex: "1", height: "8px", borderRadius: "999px", background: "#f1f3f6", overflow: "hidden" }}
                >
                  <span
                    style={{
                      display: "block",
                      width: "78%",
                      height: "100%",
                      borderRadius: "999px",
                      background: "#f08c2e",
                    }}
                  />
                </span>
                <span style={{ width: "36px", textAlign: "right", color: "#5b6470" }}>[N]</span>
              </div>{" "}
              <div style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "14px" }}>
                <span style={{ width: "28px", color: "#5b6470" }}>4★</span>
                <span
                  style={{ flex: "1", height: "8px", borderRadius: "999px", background: "#f1f3f6", overflow: "hidden" }}
                >
                  <span
                    style={{
                      display: "block",
                      width: "14%",
                      height: "100%",
                      borderRadius: "999px",
                      background: "#f08c2e",
                    }}
                  />
                </span>
                <span style={{ width: "36px", textAlign: "right", color: "#5b6470" }}>[N]</span>
              </div>{" "}
              <div style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "14px" }}>
                <span style={{ width: "28px", color: "#5b6470" }}>3★</span>
                <span
                  style={{ flex: "1", height: "8px", borderRadius: "999px", background: "#f1f3f6", overflow: "hidden" }}
                >
                  <span
                    style={{
                      display: "block",
                      width: "5%",
                      height: "100%",
                      borderRadius: "999px",
                      background: "#f08c2e",
                    }}
                  />
                </span>
                <span style={{ width: "36px", textAlign: "right", color: "#5b6470" }}>[N]</span>
              </div>{" "}
              <div style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "14px" }}>
                <span style={{ width: "28px", color: "#5b6470" }}>2★</span>
                <span
                  style={{ flex: "1", height: "8px", borderRadius: "999px", background: "#f1f3f6", overflow: "hidden" }}
                >
                  <span
                    style={{
                      display: "block",
                      width: "2%",
                      height: "100%",
                      borderRadius: "999px",
                      background: "#f08c2e",
                    }}
                  />
                </span>
                <span style={{ width: "36px", textAlign: "right", color: "#5b6470" }}>[N]</span>
              </div>{" "}
              <div style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "14px" }}>
                <span style={{ width: "28px", color: "#5b6470" }}>1★</span>
                <span
                  style={{ flex: "1", height: "8px", borderRadius: "999px", background: "#f1f3f6", overflow: "hidden" }}
                >
                  <span
                    style={{
                      display: "block",
                      width: "1%",
                      height: "100%",
                      borderRadius: "999px",
                      background: "#f08c2e",
                    }}
                  />
                </span>
                <span style={{ width: "36px", textAlign: "right", color: "#5b6470" }}>[N]</span>
              </div>{" "}
              <p style={{ margin: "4px 0 0", fontSize: "14px", color: "#5b6470" }}>
                Reviews are for OverLand4x4 overall, from verified buyers.
              </p>{" "}
            </div>{" "}
            <div style={{ flex: "2 1 520px", display: "flex", flexDirection: "column", gap: "14px" }}>
              <article
                style={{
                  background: "#ffffff",
                  borderRadius: "28px",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <span
                    style={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "999px",
                      background: "#dbe7f7",
                      color: "#2360b8",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flex: "none",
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
                  </span>{" "}
                  <span style={{ flex: "1", display: "flex", flexDirection: "column", gap: "2px" }}>
                    <span style={{ fontWeight: "500" }}>[Customer name]</span>
                    <span style={{ fontSize: "13px", color: "#5b6470" }}>[City] · [Date]</span>
                  </span>{" "}
                  <span
                    style={{
                      padding: "4px 10px",
                      borderRadius: "999px",
                      background: "#e9f5eb",
                      fontSize: "12px",
                      fontWeight: "500",
                    }}
                  >
                    Verified buyer
                  </span>{" "}
                </div>{" "}
                <span style={{ display: "inline-flex", gap: "2px", color: "#f08c2e" }} aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
                  </svg>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
                  </svg>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
                  </svg>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
                  </svg>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
                  </svg>
                </span>{" "}
                <h3 style={{ margin: "0", fontSize: "17px", fontWeight: "500" }}>
                  [Review title, e.g. “Fitted perfectly”]
                </h3>{" "}
                <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.6", color: "#5b6470" }}>
                  [Paste a real customer review here: what they bought, how it fitted, how quickly it arrived.]
                </p>{" "}
              </article>{" "}
              <article
                style={{
                  background: "#ffffff",
                  borderRadius: "28px",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <span
                    style={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "999px",
                      background: "#dbe7f7",
                      color: "#2360b8",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flex: "none",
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
                  </span>{" "}
                  <span style={{ flex: "1", display: "flex", flexDirection: "column", gap: "2px" }}>
                    <span style={{ fontWeight: "500" }}>[Customer name]</span>
                    <span style={{ fontSize: "13px", color: "#5b6470" }}>[City] · [Date]</span>
                  </span>{" "}
                  <span
                    style={{
                      padding: "4px 10px",
                      borderRadius: "999px",
                      background: "#e9f5eb",
                      fontSize: "12px",
                      fontWeight: "500",
                    }}
                  >
                    Verified buyer
                  </span>{" "}
                </div>{" "}
                <span style={{ display: "inline-flex", gap: "2px", color: "#f08c2e" }} aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
                  </svg>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
                  </svg>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
                  </svg>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
                  </svg>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
                  </svg>
                </span>{" "}
                <h3 style={{ margin: "0", fontSize: "17px", fontWeight: "500" }}>
                  [Review title, e.g. “Fast delivery”]
                </h3>{" "}
                <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.6", color: "#5b6470" }}>
                  [Paste a real customer review here: what they bought, how it fitted, how quickly it arrived.]
                </p>{" "}
              </article>{" "}
              <article
                style={{
                  background: "#ffffff",
                  borderRadius: "28px",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <span
                    style={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "999px",
                      background: "#dbe7f7",
                      color: "#2360b8",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flex: "none",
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
                  </span>{" "}
                  <span style={{ flex: "1", display: "flex", flexDirection: "column", gap: "2px" }}>
                    <span style={{ fontWeight: "500" }}>[Customer name]</span>
                    <span style={{ fontSize: "13px", color: "#5b6470" }}>[City] · [Date]</span>
                  </span>{" "}
                  <span
                    style={{
                      padding: "4px 10px",
                      borderRadius: "999px",
                      background: "#e9f5eb",
                      fontSize: "12px",
                      fontWeight: "500",
                    }}
                  >
                    Verified buyer
                  </span>{" "}
                </div>{" "}
                <span style={{ display: "inline-flex", gap: "2px", color: "#f08c2e" }} aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
                  </svg>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
                  </svg>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
                  </svg>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
                  </svg>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
                  </svg>
                </span>{" "}
                <h3 style={{ margin: "0", fontSize: "17px", fontWeight: "500" }}>
                  [Review title, e.g. “Great communication”]
                </h3>{" "}
                <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.6", color: "#5b6470" }}>
                  [Paste a real customer review here: what they bought, how it fitted, how quickly it arrived.]
                </p>{" "}
              </article>{" "}
              <button
                type="button"
                style={{
                  alignSelf: "flex-start",
                  height: "48px",
                  padding: "0 22px",
                  borderRadius: "999px",
                  border: "1px solid #c9ced6",
                  background: "#ffffff",
                  color: "#1b1f24",
                  font: "inherit",
                  fontWeight: "500",
                  cursor: "pointer",
                }}
              >
                Show more reviews
              </button>{" "}
            </div>{" "}
          </div>{" "}
        </section>{" "}
        <section style={{ maxWidth: "1440px", margin: "0 auto", padding: "72px 40px 0" }}>
          <h2
            style={{ margin: "0 0 24px", fontSize: "clamp(28px, 3vw, 40px)", fontWeight: "700", letterSpacing: "-1px" }}
          >
            More from this 2018 Hilux
          </h2>{" "}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: "20px" }}>
            <Link
              href="/part-details"
              className="lift"
              style={{
                background: "#ffffff",
                borderRadius: "28px",
                padding: "12px",
                textDecoration: "none",
                color: "#1b1f24",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              <span
                style={{
                  height: "170px",
                  borderRadius: "20px",
                  background: "#eef0f3",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <img
                  src="/assets/part-taillight.svg"
                  alt=""
                  style={{ width: "70%", height: "76%", objectFit: "contain" }}
                />
              </span>{" "}
              <span style={{ padding: "0 8px", fontSize: "14px", color: "#5b6470" }}>Hilux 2016–2020</span>{" "}
              <span style={{ padding: "0 8px", fontSize: "17px", fontWeight: "500" }}>Tail light, right side</span>{" "}
              <span
                style={{ padding: "0 8px 8px", display: "flex", justifyContent: "space-between", alignItems: "center" }}
              >
                <span style={{ fontSize: "18px", fontWeight: "700" }}>[PRICE]</span>
                <span
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "999px",
                    background: "#f1f3f6",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M7 17L17 7M9 7h8v8" />
                  </svg>
                </span>
              </span>{" "}
            </Link>{" "}
            <Link
              href="/part-details"
              className="lift"
              style={{
                background: "#ffffff",
                borderRadius: "28px",
                padding: "12px",
                textDecoration: "none",
                color: "#1b1f24",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              <span
                style={{
                  height: "170px",
                  borderRadius: "20px",
                  background: "#e8eef8",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <img
                  src="/assets/part-mirror.svg"
                  alt=""
                  style={{ width: "70%", height: "76%", objectFit: "contain" }}
                />
              </span>{" "}
              <span style={{ padding: "0 8px", fontSize: "14px", color: "#5b6470" }}>Hilux 2016–2020</span>{" "}
              <span style={{ padding: "0 8px", fontSize: "17px", fontWeight: "500" }}>Side mirror, power fold</span>{" "}
              <span
                style={{ padding: "0 8px 8px", display: "flex", justifyContent: "space-between", alignItems: "center" }}
              >
                <span style={{ fontSize: "18px", fontWeight: "700" }}>[PRICE]</span>
                <span
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "999px",
                    background: "#f1f3f6",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M7 17L17 7M9 7h8v8" />
                  </svg>
                </span>
              </span>{" "}
            </Link>{" "}
            <Link
              href="/part-details"
              className="lift"
              style={{
                background: "#ffffff",
                borderRadius: "28px",
                padding: "12px",
                textDecoration: "none",
                color: "#1b1f24",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              <span
                style={{
                  height: "170px",
                  borderRadius: "20px",
                  background: "#eef0f3",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <img
                  src="/assets/part-radiator.svg"
                  alt=""
                  style={{ width: "70%", height: "76%", objectFit: "contain" }}
                />
              </span>{" "}
              <span style={{ padding: "0 8px", fontSize: "14px", color: "#5b6470" }}>Hilux 2016–2020</span>{" "}
              <span style={{ padding: "0 8px", fontSize: "17px", fontWeight: "500" }}>Radiator with fan shroud</span>{" "}
              <span
                style={{ padding: "0 8px 8px", display: "flex", justifyContent: "space-between", alignItems: "center" }}
              >
                <span style={{ fontSize: "18px", fontWeight: "700" }}>[PRICE]</span>
                <span
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "999px",
                    background: "#f1f3f6",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M7 17L17 7M9 7h8v8" />
                  </svg>
                </span>
              </span>{" "}
            </Link>{" "}
            <Link
              href="/part-details"
              className="lift"
              style={{
                background: "#ffffff",
                borderRadius: "28px",
                padding: "12px",
                textDecoration: "none",
                color: "#1b1f24",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              <span
                style={{
                  height: "170px",
                  borderRadius: "20px",
                  background: "#e8eef8",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <img
                  src="/assets/part-bullbar.svg"
                  alt=""
                  style={{ width: "70%", height: "76%", objectFit: "contain" }}
                />
              </span>{" "}
              <span style={{ padding: "0 8px", fontSize: "14px", color: "#5b6470" }}>Hilux 2016–2020</span>{" "}
              <span style={{ padding: "0 8px", fontSize: "17px", fontWeight: "500" }}>Steel bull bar with lights</span>{" "}
              <span
                style={{ padding: "0 8px 8px", display: "flex", justifyContent: "space-between", alignItems: "center" }}
              >
                <span style={{ fontSize: "18px", fontWeight: "700" }}>[PRICE]</span>
                <span
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "999px",
                    background: "#f1f3f6",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M7 17L17 7M9 7h8v8" />
                  </svg>
                </span>
              </span>{" "}
            </Link>{" "}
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
        </section>{" "}
        <SiteFooter />
      </div>{" "}
    </>
  );
}
