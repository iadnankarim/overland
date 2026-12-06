"use client";
// Generated from overland4x4-prototype/category-lights.html — same markup, styles and behaviour as the prototype.
import Link from "next/link";
import SiteFooter from "@/components/layout/SiteFooter";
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
              paddingBottom: "140px",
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
                objectPosition: "80% 70%",
                opacity: "0.55",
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
                  <Link
                    href="/categories"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "8px",
                      height: "40px",
                      padding: "0 16px 0 12px",
                      marginRight: "8px",
                      borderRadius: "999px",
                      background: "rgba(255,255,255,0.12)",
                      color: "#ffffff",
                      textDecoration: "none",
                      fontWeight: "500",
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
                    All categories
                  </Link>{" "}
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
                    fontSize: "clamp(44px, 5.4vw, 80px)",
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
              <div
                className="glass"
                style={{
                  flex: "0 0 auto",
                  width: "300px",
                  height: "300px",
                  borderRadius: "999px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <img src="/assets/part-headlight.svg" alt="" style={{ width: "78%" }} />
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </section>{" "}
        <section
          style={{ position: "relative", zIndex: "5", maxWidth: "var(--page-max)", margin: "-96px auto 0", padding: "0 24px" }}
        >
          <div
            className="noscroll"
            style={{
              background: "#ffffff",
              borderRadius: "32px",
              padding: "12px",
              boxShadow: "0 24px 64px rgba(15,18,22,0.12)",
              display: "flex",
              gap: "6px",
              overflowX: "auto",
            }}
          >
            <button
              type="button"
              className="typecard"
              onClick={v.ty0}
              style={{
                flex: "0 0 auto",
                width: "140px",
                padding: "12px 10px 14px",
                borderRadius: "22px",
                border: "0",
                background: v.tyb0,
                color: v.tyc0,
                font: "inherit",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "8px",
                cursor: "pointer",
              }}
            >
              <span
                className="tico"
                style={{
                  width: "64px",
                  height: "64px",
                  borderRadius: "999px",
                  background: v.tyi0,
                  color: "#1b1f24",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  width="22"
                  height="22"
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
              </span>{" "}
              <span style={{ fontSize: "15px", fontWeight: "500" }}>All lights</span>{" "}
              <span style={{ fontSize: "13px", opacity: "0.7" }}>{`${v.tyn0 ?? ""} items`}</span>{" "}
            </button>{" "}
            <button
              type="button"
              className="typecard"
              onClick={v.ty1}
              style={{
                flex: "0 0 auto",
                width: "140px",
                padding: "12px 10px 14px",
                borderRadius: "22px",
                border: "0",
                background: v.tyb1,
                color: v.tyc1,
                font: "inherit",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "8px",
                cursor: "pointer",
              }}
            >
              <span
                className="tico"
                style={{
                  width: "64px",
                  height: "64px",
                  borderRadius: "999px",
                  background: v.tyi1,
                  color: "#1b1f24",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <img
                  src="/assets/part-headlight.svg"
                  alt=""
                  style={{ width: "46px", height: "46px", objectFit: "contain" }}
                />
              </span>{" "}
              <span style={{ fontSize: "15px", fontWeight: "500" }}>Headlights</span>{" "}
              <span style={{ fontSize: "13px", opacity: "0.7" }}>{`${v.tyn1 ?? ""} items`}</span>{" "}
            </button>{" "}
            <button
              type="button"
              className="typecard"
              onClick={v.ty2}
              style={{
                flex: "0 0 auto",
                width: "140px",
                padding: "12px 10px 14px",
                borderRadius: "22px",
                border: "0",
                background: v.tyb2,
                color: v.tyc2,
                font: "inherit",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "8px",
                cursor: "pointer",
              }}
            >
              <span
                className="tico"
                style={{
                  width: "64px",
                  height: "64px",
                  borderRadius: "999px",
                  background: v.tyi2,
                  color: "#1b1f24",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <img
                  src="/assets/part-taillight.svg"
                  alt=""
                  style={{ width: "46px", height: "46px", objectFit: "contain" }}
                />
              </span>{" "}
              <span style={{ fontSize: "15px", fontWeight: "500" }}>Tail lights</span>{" "}
              <span style={{ fontSize: "13px", opacity: "0.7" }}>{`${v.tyn2 ?? ""} items`}</span>{" "}
            </button>{" "}
            <button
              type="button"
              className="typecard"
              onClick={v.ty3}
              style={{
                flex: "0 0 auto",
                width: "140px",
                padding: "12px 10px 14px",
                borderRadius: "22px",
                border: "0",
                background: v.tyb3,
                color: v.tyc3,
                font: "inherit",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "8px",
                cursor: "pointer",
              }}
            >
              <span
                className="tico"
                style={{
                  width: "64px",
                  height: "64px",
                  borderRadius: "999px",
                  background: v.tyi3,
                  color: "#1b1f24",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <img
                  src="/assets/part-foglight.svg"
                  alt=""
                  style={{ width: "46px", height: "46px", objectFit: "contain" }}
                />
              </span>{" "}
              <span style={{ fontSize: "15px", fontWeight: "500" }}>Fog lights</span>{" "}
              <span style={{ fontSize: "13px", opacity: "0.7" }}>{`${v.tyn3 ?? ""} items`}</span>{" "}
            </button>{" "}
            <button
              type="button"
              className="typecard"
              onClick={v.ty4}
              style={{
                flex: "0 0 auto",
                width: "140px",
                padding: "12px 10px 14px",
                borderRadius: "22px",
                border: "0",
                background: v.tyb4,
                color: v.tyc4,
                font: "inherit",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "8px",
                cursor: "pointer",
              }}
            >
              <span
                className="tico"
                style={{
                  width: "64px",
                  height: "64px",
                  borderRadius: "999px",
                  background: v.tyi4,
                  color: "#1b1f24",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <img
                  src="/assets/part-indicator.svg"
                  alt=""
                  style={{ width: "46px", height: "46px", objectFit: "contain" }}
                />
              </span>{" "}
              <span style={{ fontSize: "15px", fontWeight: "500" }}>Indicators</span>{" "}
              <span style={{ fontSize: "13px", opacity: "0.7" }}>{`${v.tyn4 ?? ""} items`}</span>{" "}
            </button>{" "}
            <button
              type="button"
              className="typecard"
              onClick={v.ty5}
              style={{
                flex: "0 0 auto",
                width: "140px",
                padding: "12px 10px 14px",
                borderRadius: "22px",
                border: "0",
                background: v.tyb5,
                color: v.tyc5,
                font: "inherit",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "8px",
                cursor: "pointer",
              }}
            >
              <span
                className="tico"
                style={{
                  width: "64px",
                  height: "64px",
                  borderRadius: "999px",
                  background: v.tyi5,
                  color: "#1b1f24",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <img
                  src="/assets/part-lightbar.svg"
                  alt=""
                  style={{ width: "46px", height: "46px", objectFit: "contain" }}
                />
              </span>{" "}
              <span style={{ fontSize: "15px", fontWeight: "500" }}>Light bars</span>{" "}
              <span style={{ fontSize: "13px", opacity: "0.7" }}>{`${v.tyn5 ?? ""} items`}</span>{" "}
            </button>{" "}
            <button
              type="button"
              className="typecard"
              onClick={v.ty6}
              style={{
                flex: "0 0 auto",
                width: "140px",
                padding: "12px 10px 14px",
                borderRadius: "22px",
                border: "0",
                background: v.tyb6,
                color: v.tyc6,
                font: "inherit",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "8px",
                cursor: "pointer",
              }}
            >
              <span
                className="tico"
                style={{
                  width: "64px",
                  height: "64px",
                  borderRadius: "999px",
                  background: v.tyi6,
                  color: "#1b1f24",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <img
                  src="/assets/part-spotlight.svg"
                  alt=""
                  style={{ width: "46px", height: "46px", objectFit: "contain" }}
                />
              </span>{" "}
              <span style={{ fontSize: "15px", fontWeight: "500" }}>Driving lights</span>{" "}
              <span style={{ fontSize: "13px", opacity: "0.7" }}>{`${v.tyn6 ?? ""} items`}</span>{" "}
            </button>{" "}
          </div>{" "}
        </section>{" "}
        <section style={{ maxWidth: "var(--page-max)", margin: "0 auto", padding: "40px 24px 0" }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "16px",
              marginBottom: "24px",
            }}
          >
            <div style={{ display: "flex", alignItems: "baseline", gap: "12px" }}>
              <h2 style={{ margin: "0", fontSize: "30px", fontWeight: "700", letterSpacing: "-0.5px" }}>
                {v.typeTitle}
              </h2>{" "}
              <span style={{ fontSize: "15px", color: "#5b6470" }}>{v.countLabel}</span>{" "}
            </div>{" "}
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px" }}>
              <button
                type="button"
                onClick={v.toggleFit}
                style={{
                  height: "48px",
                  padding: "0 16px 0 8px",
                  borderRadius: "999px",
                  border: "0",
                  background: "#ffffff",
                  font: "inherit",
                  fontSize: "15px",
                  fontWeight: "500",
                  color: "#1b1f24",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  cursor: "pointer",
                }}
              >
                <span
                  style={{
                    width: "44px",
                    height: "28px",
                    borderRadius: "999px",
                    background: v.swBg,
                    position: "relative",
                    transition: "background .2s",
                  }}
                >
                  <span
                    style={{
                      position: "absolute",
                      top: "3px",
                      left: v.swX,
                      width: "22px",
                      height: "22px",
                      borderRadius: "999px",
                      background: "#ffffff",
                      boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
                      transition: "left .2s",
                    }}
                  />
                </span>
                {"\nOnly fits my 2018 Hilux"}
              </button>{" "}
              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  height: "48px",
                  padding: "0 16px",
                  borderRadius: "999px",
                  background: "#ffffff",
                  fontSize: "14px",
                  color: "#5b6470",
                }}
              >
                Sort
                <select
                  style={{
                    border: "0",
                    background: "transparent",
                    font: "inherit",
                    fontSize: "15px",
                    fontWeight: "500",
                    color: "#1b1f24",
                    outline: "none",
                  }}
                >
                  <option>Newest first</option>
                  <option>Price: low to high</option>
                  <option>Price: high to low</option>
                </select>
              </label>{" "}
            </div>{" "}
          </div>{" "}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "20px" }}>
            {v.it0 ? (
              <>
                <article
                  className="lift"
                  style={{
                    background: "#ffffff",
                    borderRadius: "28px",
                    padding: "12px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "14px",
                  }}
                >
                  <Link
                    href="/part-details"
                    aria-hidden="true"
                    tabIndex="-1"
                    style={{
                      position: "relative",
                      height: "200px",
                      borderRadius: "20px",
                      background: "#e8eef8",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <img
                      src="/assets/part-headlight.svg"
                      alt=""
                      style={{ width: "72%", height: "76%", objectFit: "contain" }}
                    />{" "}
                    <span
                      style={{
                        position: "absolute",
                        top: "12px",
                        left: "12px",
                        padding: "5px 12px",
                        borderRadius: "999px",
                        background: "#ffffff",
                        fontSize: "13px",
                        fontWeight: "500",
                        color: "#1b1f24",
                      }}
                    >
                      Checked
                    </span>{" "}
                    <span
                      style={{
                        position: "absolute",
                        bottom: "12px",
                        left: "12px",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "4px",
                        padding: "5px 10px",
                        borderRadius: "999px",
                        background: "#3fa34d",
                        color: "#1b1f24",
                        fontSize: "12px",
                        fontWeight: "500",
                      }}
                    >
                      ✓ Fits your Hilux
                    </span>{" "}
                  </Link>{" "}
                  <div style={{ padding: "0 8px 6px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "14px", color: "#5b6470" }}>Toyota Hilux · 2016–2020</span>{" "}
                    <h3 style={{ margin: "0", fontSize: "18px", fontWeight: "500", lineHeight: "1.3" }}>
                      <Link href="/part-details" style={{ color: "inherit", textDecoration: "none" }}>
                        Headlight assembly, left side
                      </Link>
                    </h3>{" "}
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        fontSize: "13px",
                        color: "#3a3f47",
                      }}
                    >
                      <svg
                        width="16"
                        height="16"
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
                      Ships nationwide
                    </span>{" "}
                    <div
                      style={{
                        marginTop: "6px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "8px",
                      }}
                    >
                      <span style={{ fontSize: "20px", fontWeight: "700" }}>[PRICE]</span>{" "}
                      <button
                        type="button"
                        onClick={v.add}
                        style={{
                          height: "44px",
                          padding: "0 18px",
                          borderRadius: "999px",
                          border: "0",
                          background: "#2b6cc4",
                          color: "#ffffff",
                          font: "inherit",
                          fontWeight: "500",
                          display: "flex",
                          alignItems: "center",
                          gap: "6px",
                          cursor: "pointer",
                        }}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          aria-hidden="true"
                        >
                          <path d="M12 5v14M5 12h14" />
                        </svg>
                        Add
                      </button>{" "}
                    </div>{" "}
                  </div>{" "}
                </article>{" "}
              </>
            ) : null}{" "}
            {v.it1 ? (
              <>
                <article
                  className="lift"
                  style={{
                    background: "#ffffff",
                    borderRadius: "28px",
                    padding: "12px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "14px",
                  }}
                >
                  <Link
                    href="/part-details"
                    aria-hidden="true"
                    tabIndex="-1"
                    style={{
                      position: "relative",
                      height: "200px",
                      borderRadius: "20px",
                      background: "#eef0f3",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <img
                      src="/assets/part-headlight-angle.svg"
                      alt=""
                      style={{ width: "72%", height: "76%", objectFit: "contain" }}
                    />{" "}
                    <span
                      style={{
                        position: "absolute",
                        top: "12px",
                        left: "12px",
                        padding: "5px 12px",
                        borderRadius: "999px",
                        background: "#ffffff",
                        fontSize: "13px",
                        fontWeight: "500",
                        color: "#1b1f24",
                      }}
                    >
                      Checked
                    </span>{" "}
                    <span
                      style={{
                        position: "absolute",
                        bottom: "12px",
                        left: "12px",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "4px",
                        padding: "5px 10px",
                        borderRadius: "999px",
                        background: "#3fa34d",
                        color: "#1b1f24",
                        fontSize: "12px",
                        fontWeight: "500",
                      }}
                    >
                      ✓ Fits your Hilux
                    </span>{" "}
                  </Link>{" "}
                  <div style={{ padding: "0 8px 6px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "14px", color: "#5b6470" }}>Toyota Hilux · 2016–2020</span>{" "}
                    <h3 style={{ margin: "0", fontSize: "18px", fontWeight: "500", lineHeight: "1.3" }}>
                      <Link href="/part-details" style={{ color: "inherit", textDecoration: "none" }}>
                        Headlight assembly, right side
                      </Link>
                    </h3>{" "}
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        fontSize: "13px",
                        color: "#3a3f47",
                      }}
                    >
                      <svg
                        width="16"
                        height="16"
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
                      Ships nationwide
                    </span>{" "}
                    <div
                      style={{
                        marginTop: "6px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "8px",
                      }}
                    >
                      <span style={{ fontSize: "20px", fontWeight: "700" }}>[PRICE]</span>{" "}
                      <button
                        type="button"
                        onClick={v.add}
                        style={{
                          height: "44px",
                          padding: "0 18px",
                          borderRadius: "999px",
                          border: "0",
                          background: "#2b6cc4",
                          color: "#ffffff",
                          font: "inherit",
                          fontWeight: "500",
                          display: "flex",
                          alignItems: "center",
                          gap: "6px",
                          cursor: "pointer",
                        }}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          aria-hidden="true"
                        >
                          <path d="M12 5v14M5 12h14" />
                        </svg>
                        Add
                      </button>{" "}
                    </div>{" "}
                  </div>{" "}
                </article>{" "}
              </>
            ) : null}{" "}
            {v.it2 ? (
              <>
                <article
                  className="lift"
                  style={{
                    background: "#ffffff",
                    borderRadius: "28px",
                    padding: "12px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "14px",
                  }}
                >
                  <Link
                    href="/part-details"
                    aria-hidden="true"
                    tabIndex="-1"
                    style={{
                      position: "relative",
                      height: "200px",
                      borderRadius: "20px",
                      background: "#e8eef8",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <img
                      src="/assets/part-headlight.svg"
                      alt=""
                      style={{ width: "72%", height: "76%", objectFit: "contain" }}
                    />{" "}
                    <span
                      style={{
                        position: "absolute",
                        top: "12px",
                        left: "12px",
                        padding: "5px 12px",
                        borderRadius: "999px",
                        background: "#ffffff",
                        fontSize: "13px",
                        fontWeight: "500",
                        color: "#1b1f24",
                      }}
                    >
                      Tested
                    </span>{" "}
                  </Link>{" "}
                  <div style={{ padding: "0 8px 6px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "14px", color: "#5b6470" }}>LandCruiser 200 · 2016–2021</span>{" "}
                    <h3 style={{ margin: "0", fontSize: "18px", fontWeight: "500", lineHeight: "1.3" }}>
                      <Link href="/part-details" style={{ color: "inherit", textDecoration: "none" }}>
                        LED headlight, left side
                      </Link>
                    </h3>{" "}
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        fontSize: "13px",
                        color: "#3a3f47",
                      }}
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z" />
                        <circle cx="12" cy="9" r="2.5" />
                      </svg>
                      {"Click & collect"}
                    </span>{" "}
                    <div
                      style={{
                        marginTop: "6px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "8px",
                      }}
                    >
                      <span style={{ fontSize: "15px", color: "#5b6470" }}>Price on request</span>{" "}
                      <Link
                        href="/request-part"
                        style={{
                          height: "44px",
                          padding: "0 18px",
                          borderRadius: "999px",
                          border: "1px solid #2b6cc4",
                          color: "#2360b8",
                          textDecoration: "none",
                          fontWeight: "500",
                          display: "inline-flex",
                          alignItems: "center",
                        }}
                      >
                        Request
                      </Link>{" "}
                    </div>{" "}
                  </div>{" "}
                </article>{" "}
              </>
            ) : null}{" "}
            {v.it3 ? (
              <>
                <article
                  className="lift"
                  style={{
                    background: "#ffffff",
                    borderRadius: "28px",
                    padding: "12px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "14px",
                  }}
                >
                  <Link
                    href="/part-details"
                    aria-hidden="true"
                    tabIndex="-1"
                    style={{
                      position: "relative",
                      height: "200px",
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
                      style={{ width: "72%", height: "76%", objectFit: "contain" }}
                    />{" "}
                    <span
                      style={{
                        position: "absolute",
                        top: "12px",
                        left: "12px",
                        padding: "5px 12px",
                        borderRadius: "999px",
                        background: "#ffffff",
                        fontSize: "13px",
                        fontWeight: "500",
                        color: "#1b1f24",
                      }}
                    >
                      Checked
                    </span>{" "}
                    <span
                      style={{
                        position: "absolute",
                        bottom: "12px",
                        left: "12px",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "4px",
                        padding: "5px 10px",
                        borderRadius: "999px",
                        background: "#3fa34d",
                        color: "#1b1f24",
                        fontSize: "12px",
                        fontWeight: "500",
                      }}
                    >
                      ✓ Fits your Hilux
                    </span>{" "}
                  </Link>{" "}
                  <div style={{ padding: "0 8px 6px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "14px", color: "#5b6470" }}>Toyota Hilux · 2015–2020</span>{" "}
                    <h3 style={{ margin: "0", fontSize: "18px", fontWeight: "500", lineHeight: "1.3" }}>
                      <Link href="/part-details" style={{ color: "inherit", textDecoration: "none" }}>
                        Tail light, right side
                      </Link>
                    </h3>{" "}
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        fontSize: "13px",
                        color: "#3a3f47",
                      }}
                    >
                      <svg
                        width="16"
                        height="16"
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
                      Ships nationwide
                    </span>{" "}
                    <div
                      style={{
                        marginTop: "6px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "8px",
                      }}
                    >
                      <span style={{ fontSize: "20px", fontWeight: "700" }}>[PRICE]</span>{" "}
                      <button
                        type="button"
                        onClick={v.add}
                        style={{
                          height: "44px",
                          padding: "0 18px",
                          borderRadius: "999px",
                          border: "0",
                          background: "#2b6cc4",
                          color: "#ffffff",
                          font: "inherit",
                          fontWeight: "500",
                          display: "flex",
                          alignItems: "center",
                          gap: "6px",
                          cursor: "pointer",
                        }}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          aria-hidden="true"
                        >
                          <path d="M12 5v14M5 12h14" />
                        </svg>
                        Add
                      </button>{" "}
                    </div>{" "}
                  </div>{" "}
                </article>{" "}
              </>
            ) : null}{" "}
            {v.it4 ? (
              <>
                <article
                  className="lift"
                  style={{
                    background: "#ffffff",
                    borderRadius: "28px",
                    padding: "12px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "14px",
                  }}
                >
                  <Link
                    href="/part-details"
                    aria-hidden="true"
                    tabIndex="-1"
                    style={{
                      position: "relative",
                      height: "200px",
                      borderRadius: "20px",
                      background: "#e8eef8",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <img
                      src="/assets/part-taillight.svg"
                      alt=""
                      style={{ width: "72%", height: "76%", objectFit: "contain" }}
                    />{" "}
                    <span
                      style={{
                        position: "absolute",
                        top: "12px",
                        left: "12px",
                        padding: "5px 12px",
                        borderRadius: "999px",
                        background: "#ffffff",
                        fontSize: "13px",
                        fontWeight: "500",
                        color: "#1b1f24",
                      }}
                    >
                      Minor marks
                    </span>{" "}
                  </Link>{" "}
                  <div style={{ padding: "0 8px 6px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "14px", color: "#5b6470" }}>Ford Ranger PX · 2015–2018</span>{" "}
                    <h3 style={{ margin: "0", fontSize: "18px", fontWeight: "500", lineHeight: "1.3" }}>
                      <Link href="/part-details" style={{ color: "inherit", textDecoration: "none" }}>
                        Tail light, left side
                      </Link>
                    </h3>{" "}
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        fontSize: "13px",
                        color: "#3a3f47",
                      }}
                    >
                      <svg
                        width="16"
                        height="16"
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
                      Ships nationwide
                    </span>{" "}
                    <div
                      style={{
                        marginTop: "6px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "8px",
                      }}
                    >
                      <span style={{ fontSize: "20px", fontWeight: "700" }}>[PRICE]</span>{" "}
                      <button
                        type="button"
                        onClick={v.add}
                        style={{
                          height: "44px",
                          padding: "0 18px",
                          borderRadius: "999px",
                          border: "0",
                          background: "#2b6cc4",
                          color: "#ffffff",
                          font: "inherit",
                          fontWeight: "500",
                          display: "flex",
                          alignItems: "center",
                          gap: "6px",
                          cursor: "pointer",
                        }}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          aria-hidden="true"
                        >
                          <path d="M12 5v14M5 12h14" />
                        </svg>
                        Add
                      </button>{" "}
                    </div>{" "}
                  </div>{" "}
                </article>{" "}
              </>
            ) : null}{" "}
            {v.it5 ? (
              <>
                <article
                  className="lift"
                  style={{
                    background: "#ffffff",
                    borderRadius: "28px",
                    padding: "12px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "14px",
                  }}
                >
                  <Link
                    href="/part-details"
                    aria-hidden="true"
                    tabIndex="-1"
                    style={{
                      position: "relative",
                      height: "200px",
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
                      style={{ width: "72%", height: "76%", objectFit: "contain" }}
                    />{" "}
                    <span
                      style={{
                        position: "absolute",
                        top: "12px",
                        left: "12px",
                        padding: "5px 12px",
                        borderRadius: "999px",
                        background: "#ffffff",
                        fontSize: "13px",
                        fontWeight: "500",
                        color: "#1b1f24",
                      }}
                    >
                      Pair
                    </span>{" "}
                  </Link>{" "}
                  <div style={{ padding: "0 8px 6px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "14px", color: "#5b6470" }}>Nissan Patrol Y61</span>{" "}
                    <h3 style={{ margin: "0", fontSize: "18px", fontWeight: "500", lineHeight: "1.3" }}>
                      <Link href="/part-details" style={{ color: "inherit", textDecoration: "none" }}>
                        Tail lights, pair
                      </Link>
                    </h3>{" "}
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        fontSize: "13px",
                        color: "#3a3f47",
                      }}
                    >
                      <svg
                        width="16"
                        height="16"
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
                      Ships nationwide
                    </span>{" "}
                    <div
                      style={{
                        marginTop: "6px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "8px",
                      }}
                    >
                      <span style={{ fontSize: "20px", fontWeight: "700" }}>[PRICE]</span>{" "}
                      <button
                        type="button"
                        onClick={v.add}
                        style={{
                          height: "44px",
                          padding: "0 18px",
                          borderRadius: "999px",
                          border: "0",
                          background: "#2b6cc4",
                          color: "#ffffff",
                          font: "inherit",
                          fontWeight: "500",
                          display: "flex",
                          alignItems: "center",
                          gap: "6px",
                          cursor: "pointer",
                        }}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          aria-hidden="true"
                        >
                          <path d="M12 5v14M5 12h14" />
                        </svg>
                        Add
                      </button>{" "}
                    </div>{" "}
                  </div>{" "}
                </article>{" "}
              </>
            ) : null}{" "}
            {v.it6 ? (
              <>
                <article
                  className="lift"
                  style={{
                    background: "#ffffff",
                    borderRadius: "28px",
                    padding: "12px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "14px",
                  }}
                >
                  <Link
                    href="/part-details"
                    aria-hidden="true"
                    tabIndex="-1"
                    style={{
                      position: "relative",
                      height: "200px",
                      borderRadius: "20px",
                      background: "#fbefe2",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <img
                      src="/assets/part-foglight.svg"
                      alt=""
                      style={{ width: "72%", height: "76%", objectFit: "contain" }}
                    />{" "}
                    <span
                      style={{
                        position: "absolute",
                        top: "12px",
                        left: "12px",
                        padding: "5px 12px",
                        borderRadius: "999px",
                        background: "#ffffff",
                        fontSize: "13px",
                        fontWeight: "500",
                        color: "#1b1f24",
                      }}
                    >
                      Pair
                    </span>{" "}
                    <span
                      style={{
                        position: "absolute",
                        bottom: "12px",
                        left: "12px",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "4px",
                        padding: "5px 10px",
                        borderRadius: "999px",
                        background: "#3fa34d",
                        color: "#1b1f24",
                        fontSize: "12px",
                        fontWeight: "500",
                      }}
                    >
                      ✓ Fits your Hilux
                    </span>{" "}
                  </Link>{" "}
                  <div style={{ padding: "0 8px 6px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "14px", color: "#5b6470" }}>Toyota Hilux · 2016–2020</span>{" "}
                    <h3 style={{ margin: "0", fontSize: "18px", fontWeight: "500", lineHeight: "1.3" }}>
                      <Link href="/part-details" style={{ color: "inherit", textDecoration: "none" }}>
                        Fog lights with bezels, pair
                      </Link>
                    </h3>{" "}
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        fontSize: "13px",
                        color: "#3a3f47",
                      }}
                    >
                      <svg
                        width="16"
                        height="16"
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
                      Ships nationwide
                    </span>{" "}
                    <div
                      style={{
                        marginTop: "6px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "8px",
                      }}
                    >
                      <span style={{ fontSize: "20px", fontWeight: "700" }}>[PRICE]</span>{" "}
                      <button
                        type="button"
                        onClick={v.add}
                        style={{
                          height: "44px",
                          padding: "0 18px",
                          borderRadius: "999px",
                          border: "0",
                          background: "#2b6cc4",
                          color: "#ffffff",
                          font: "inherit",
                          fontWeight: "500",
                          display: "flex",
                          alignItems: "center",
                          gap: "6px",
                          cursor: "pointer",
                        }}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          aria-hidden="true"
                        >
                          <path d="M12 5v14M5 12h14" />
                        </svg>
                        Add
                      </button>{" "}
                    </div>{" "}
                  </div>{" "}
                </article>{" "}
              </>
            ) : null}{" "}
            {v.it7 ? (
              <>
                <article
                  className="lift"
                  style={{
                    background: "#ffffff",
                    borderRadius: "28px",
                    padding: "12px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "14px",
                  }}
                >
                  <Link
                    href="/part-details"
                    aria-hidden="true"
                    tabIndex="-1"
                    style={{
                      position: "relative",
                      height: "200px",
                      borderRadius: "20px",
                      background: "#fbefe2",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <img
                      src="/assets/part-foglight.svg"
                      alt=""
                      style={{ width: "72%", height: "76%", objectFit: "contain" }}
                    />{" "}
                    <span
                      style={{
                        position: "absolute",
                        top: "12px",
                        left: "12px",
                        padding: "5px 12px",
                        borderRadius: "999px",
                        background: "#ffffff",
                        fontSize: "13px",
                        fontWeight: "500",
                        color: "#1b1f24",
                      }}
                    >
                      Checked
                    </span>{" "}
                  </Link>{" "}
                  <div style={{ padding: "0 8px 6px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "14px", color: "#5b6470" }}>Isuzu D-Max · 2017–2020</span>{" "}
                    <h3 style={{ margin: "0", fontSize: "18px", fontWeight: "500", lineHeight: "1.3" }}>
                      <Link href="/part-details" style={{ color: "inherit", textDecoration: "none" }}>
                        Fog light, left side
                      </Link>
                    </h3>{" "}
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        fontSize: "13px",
                        color: "#3a3f47",
                      }}
                    >
                      <svg
                        width="16"
                        height="16"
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
                      Ships nationwide
                    </span>{" "}
                    <div
                      style={{
                        marginTop: "6px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "8px",
                      }}
                    >
                      <span style={{ fontSize: "20px", fontWeight: "700" }}>[PRICE]</span>{" "}
                      <button
                        type="button"
                        onClick={v.add}
                        style={{
                          height: "44px",
                          padding: "0 18px",
                          borderRadius: "999px",
                          border: "0",
                          background: "#2b6cc4",
                          color: "#ffffff",
                          font: "inherit",
                          fontWeight: "500",
                          display: "flex",
                          alignItems: "center",
                          gap: "6px",
                          cursor: "pointer",
                        }}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          aria-hidden="true"
                        >
                          <path d="M12 5v14M5 12h14" />
                        </svg>
                        Add
                      </button>{" "}
                    </div>{" "}
                  </div>{" "}
                </article>{" "}
              </>
            ) : null}{" "}
            {v.it8 ? (
              <>
                <article
                  className="lift"
                  style={{
                    background: "#ffffff",
                    borderRadius: "28px",
                    padding: "12px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "14px",
                  }}
                >
                  <Link
                    href="/part-details"
                    aria-hidden="true"
                    tabIndex="-1"
                    style={{
                      position: "relative",
                      height: "200px",
                      borderRadius: "20px",
                      background: "#fbefe2",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <img
                      src="/assets/part-indicator.svg"
                      alt=""
                      style={{ width: "72%", height: "76%", objectFit: "contain" }}
                    />{" "}
                    <span
                      style={{
                        position: "absolute",
                        top: "12px",
                        left: "12px",
                        padding: "5px 12px",
                        borderRadius: "999px",
                        background: "#ffffff",
                        fontSize: "13px",
                        fontWeight: "500",
                        color: "#1b1f24",
                      }}
                    >
                      Checked
                    </span>{" "}
                    <span
                      style={{
                        position: "absolute",
                        bottom: "12px",
                        left: "12px",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "4px",
                        padding: "5px 10px",
                        borderRadius: "999px",
                        background: "#3fa34d",
                        color: "#1b1f24",
                        fontSize: "12px",
                        fontWeight: "500",
                      }}
                    >
                      ✓ Fits your Hilux
                    </span>{" "}
                  </Link>{" "}
                  <div style={{ padding: "0 8px 6px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "14px", color: "#5b6470" }}>Toyota Hilux · 2015–2020</span>{" "}
                    <h3 style={{ margin: "0", fontSize: "18px", fontWeight: "500", lineHeight: "1.3" }}>
                      <Link href="/part-details" style={{ color: "inherit", textDecoration: "none" }}>
                        Mirror indicator, right side
                      </Link>
                    </h3>{" "}
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        fontSize: "13px",
                        color: "#3a3f47",
                      }}
                    >
                      <svg
                        width="16"
                        height="16"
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
                      Ships nationwide
                    </span>{" "}
                    <div
                      style={{
                        marginTop: "6px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "8px",
                      }}
                    >
                      <span style={{ fontSize: "20px", fontWeight: "700" }}>[PRICE]</span>{" "}
                      <button
                        type="button"
                        onClick={v.add}
                        style={{
                          height: "44px",
                          padding: "0 18px",
                          borderRadius: "999px",
                          border: "0",
                          background: "#2b6cc4",
                          color: "#ffffff",
                          font: "inherit",
                          fontWeight: "500",
                          display: "flex",
                          alignItems: "center",
                          gap: "6px",
                          cursor: "pointer",
                        }}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          aria-hidden="true"
                        >
                          <path d="M12 5v14M5 12h14" />
                        </svg>
                        Add
                      </button>{" "}
                    </div>{" "}
                  </div>{" "}
                </article>{" "}
              </>
            ) : null}{" "}
            {v.it9 ? (
              <>
                <article
                  className="lift"
                  style={{
                    background: "#ffffff",
                    borderRadius: "28px",
                    padding: "12px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "14px",
                  }}
                >
                  <Link
                    href="/part-details"
                    aria-hidden="true"
                    tabIndex="-1"
                    style={{
                      position: "relative",
                      height: "200px",
                      borderRadius: "20px",
                      background: "#fbefe2",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <img
                      src="/assets/part-indicator.svg"
                      alt=""
                      style={{ width: "72%", height: "76%", objectFit: "contain" }}
                    />{" "}
                    <span
                      style={{
                        position: "absolute",
                        top: "12px",
                        left: "12px",
                        padding: "5px 12px",
                        borderRadius: "999px",
                        background: "#ffffff",
                        fontSize: "13px",
                        fontWeight: "500",
                        color: "#1b1f24",
                      }}
                    >
                      Checked
                    </span>{" "}
                  </Link>{" "}
                  <div style={{ padding: "0 8px 6px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "14px", color: "#5b6470" }}>LandCruiser 79 Series</span>{" "}
                    <h3 style={{ margin: "0", fontSize: "18px", fontWeight: "500", lineHeight: "1.3" }}>
                      <Link href="/part-details" style={{ color: "inherit", textDecoration: "none" }}>
                        Front indicator, left side
                      </Link>
                    </h3>{" "}
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        fontSize: "13px",
                        color: "#3a3f47",
                      }}
                    >
                      <svg
                        width="16"
                        height="16"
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
                      Ships nationwide
                    </span>{" "}
                    <div
                      style={{
                        marginTop: "6px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "8px",
                      }}
                    >
                      <span style={{ fontSize: "20px", fontWeight: "700" }}>[PRICE]</span>{" "}
                      <button
                        type="button"
                        onClick={v.add}
                        style={{
                          height: "44px",
                          padding: "0 18px",
                          borderRadius: "999px",
                          border: "0",
                          background: "#2b6cc4",
                          color: "#ffffff",
                          font: "inherit",
                          fontWeight: "500",
                          display: "flex",
                          alignItems: "center",
                          gap: "6px",
                          cursor: "pointer",
                        }}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          aria-hidden="true"
                        >
                          <path d="M12 5v14M5 12h14" />
                        </svg>
                        Add
                      </button>{" "}
                    </div>{" "}
                  </div>{" "}
                </article>{" "}
              </>
            ) : null}{" "}
            {v.it10 ? (
              <>
                <article
                  className="lift"
                  style={{
                    background: "#ffffff",
                    borderRadius: "28px",
                    padding: "12px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "14px",
                  }}
                >
                  <Link
                    href="/part-details"
                    aria-hidden="true"
                    tabIndex="-1"
                    style={{
                      position: "relative",
                      height: "200px",
                      borderRadius: "20px",
                      background: "#e8eef8",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <img
                      src="/assets/part-lightbar.svg"
                      alt=""
                      style={{ width: "72%", height: "76%", objectFit: "contain" }}
                    />{" "}
                    <span
                      style={{
                        position: "absolute",
                        top: "12px",
                        left: "12px",
                        padding: "5px 12px",
                        borderRadius: "999px",
                        background: "#ffffff",
                        fontSize: "13px",
                        fontWeight: "500",
                        color: "#1b1f24",
                      }}
                    >
                      Tested
                    </span>{" "}
                    <span
                      style={{
                        position: "absolute",
                        bottom: "12px",
                        left: "12px",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "4px",
                        padding: "5px 10px",
                        borderRadius: "999px",
                        background: "#3fa34d",
                        color: "#1b1f24",
                        fontSize: "12px",
                        fontWeight: "500",
                      }}
                    >
                      ✓ Fits your Hilux
                    </span>{" "}
                  </Link>{" "}
                  <div style={{ padding: "0 8px 6px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "14px", color: "#5b6470" }}>Universal fit</span>{" "}
                    <h3 style={{ margin: "0", fontSize: "18px", fontWeight: "500", lineHeight: "1.3" }}>
                      <Link href="/part-details" style={{ color: "inherit", textDecoration: "none" }}>
                        {'32" LED light bar with brackets'}
                      </Link>
                    </h3>{" "}
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        fontSize: "13px",
                        color: "#3a3f47",
                      }}
                    >
                      <svg
                        width="16"
                        height="16"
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
                      Ships nationwide
                    </span>{" "}
                    <div
                      style={{
                        marginTop: "6px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "8px",
                      }}
                    >
                      <span style={{ fontSize: "20px", fontWeight: "700" }}>[PRICE]</span>{" "}
                      <button
                        type="button"
                        onClick={v.add}
                        style={{
                          height: "44px",
                          padding: "0 18px",
                          borderRadius: "999px",
                          border: "0",
                          background: "#2b6cc4",
                          color: "#ffffff",
                          font: "inherit",
                          fontWeight: "500",
                          display: "flex",
                          alignItems: "center",
                          gap: "6px",
                          cursor: "pointer",
                        }}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          aria-hidden="true"
                        >
                          <path d="M12 5v14M5 12h14" />
                        </svg>
                        Add
                      </button>{" "}
                    </div>{" "}
                  </div>{" "}
                </article>{" "}
              </>
            ) : null}{" "}
            {v.it11 ? (
              <>
                <article
                  className="lift"
                  style={{
                    background: "#ffffff",
                    borderRadius: "28px",
                    padding: "12px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "14px",
                  }}
                >
                  <Link
                    href="/part-details"
                    aria-hidden="true"
                    tabIndex="-1"
                    style={{
                      position: "relative",
                      height: "200px",
                      borderRadius: "20px",
                      background: "#e8eef8",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <img
                      src="/assets/part-spotlight.svg"
                      alt=""
                      style={{ width: "72%", height: "76%", objectFit: "contain" }}
                    />{" "}
                    <span
                      style={{
                        position: "absolute",
                        top: "12px",
                        left: "12px",
                        padding: "5px 12px",
                        borderRadius: "999px",
                        background: "#ffffff",
                        fontSize: "13px",
                        fontWeight: "500",
                        color: "#1b1f24",
                      }}
                    >
                      Pair
                    </span>{" "}
                    <span
                      style={{
                        position: "absolute",
                        bottom: "12px",
                        left: "12px",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "4px",
                        padding: "5px 10px",
                        borderRadius: "999px",
                        background: "#3fa34d",
                        color: "#1b1f24",
                        fontSize: "12px",
                        fontWeight: "500",
                      }}
                    >
                      ✓ Fits your Hilux
                    </span>{" "}
                  </Link>{" "}
                  <div style={{ padding: "0 8px 6px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "14px", color: "#5b6470" }}>Universal fit</span>{" "}
                    <h3 style={{ margin: "0", fontSize: "18px", fontWeight: "500", lineHeight: "1.3" }}>
                      <Link href="/part-details" style={{ color: "inherit", textDecoration: "none" }}>
                        {'9" LED driving lights, pair'}
                      </Link>
                    </h3>{" "}
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        fontSize: "13px",
                        color: "#3a3f47",
                      }}
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z" />
                        <circle cx="12" cy="9" r="2.5" />
                      </svg>
                      {"Click & collect"}
                    </span>{" "}
                    <div
                      style={{
                        marginTop: "6px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "8px",
                      }}
                    >
                      <span style={{ fontSize: "20px", fontWeight: "700" }}>[PRICE]</span>{" "}
                      <button
                        type="button"
                        onClick={v.add}
                        style={{
                          height: "44px",
                          padding: "0 18px",
                          borderRadius: "999px",
                          border: "0",
                          background: "#2b6cc4",
                          color: "#ffffff",
                          font: "inherit",
                          fontWeight: "500",
                          display: "flex",
                          alignItems: "center",
                          gap: "6px",
                          cursor: "pointer",
                        }}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          aria-hidden="true"
                        >
                          <path d="M12 5v14M5 12h14" />
                        </svg>
                        Add
                      </button>{" "}
                    </div>{" "}
                  </div>{" "}
                </article>{" "}
              </>
            ) : null}{" "}
          </div>{" "}
          {v.empty ? (
            <>
              <div
                style={{
                  background: "#ffffff",
                  borderRadius: "28px",
                  padding: "48px 32px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "12px",
                  textAlign: "center",
                }}
              >
                <span
                  style={{
                    width: "64px",
                    height: "64px",
                    borderRadius: "999px",
                    background: "#f1f3f6",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#5b6470"
                    strokeWidth="2"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <circle cx="11" cy="11" r="7" />
                    <path d="M20 20l-4-4" />
                  </svg>
                </span>{" "}
                <h3 style={{ margin: "0", fontSize: "21px", fontWeight: "500" }}>None listed for your Hilux yet</h3>{" "}
                <p style={{ margin: "0", fontSize: "15px", color: "#5b6470", maxWidth: "420px" }}>
                  It may still be on a vehicle in the yard. Send us a request and we’ll check.
                </p>{" "}
                <Link
                  href="/request-part"
                  style={{
                    marginTop: "6px",
                    height: "52px",
                    padding: "0 24px",
                    borderRadius: "999px",
                    background: "#2b6cc4",
                    color: "#ffffff",
                    textDecoration: "none",
                    fontWeight: "500",
                    display: "inline-flex",
                    alignItems: "center",
                  }}
                >
                  Request this part
                </Link>{" "}
              </div>{" "}
            </>
          ) : null}{" "}
        </section>{" "}
        <section style={{ maxWidth: "var(--page-max)", margin: "0 auto", padding: "96px 24px 0" }}>
          <span
            style={{
              fontSize: "14px",
              fontWeight: "500",
              letterSpacing: "1.5px",
              textTransform: "uppercase",
              color: "#2b6cc4",
            }}
          >
            Buying guide
          </span>{" "}
          <h2
            style={{
              margin: "8px 0 28px",
              fontSize: "clamp(30px, 3.4vw, 46px)",
              fontWeight: "700",
              letterSpacing: "-1px",
              lineHeight: "1.1",
            }}
          >
            Get the right light, first time
          </h2>{" "}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "20px" }}>
            <div
              style={{
                background: "#ffffff",
                borderRadius: "28px",
                padding: "28px",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              <span
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "14px",
                  background: "#dbe7f7",
                  color: "#2360b8",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: "700",
                }}
              >
                1
              </span>{" "}
              <h3 style={{ margin: "0", fontSize: "19px", fontWeight: "500" }}>Left or right?</h3>{" "}
              <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.6", color: "#5b6470" }}>
                “Left” and “right” mean as you sit in the driver’s seat. Check which side you need before you order.
              </p>{" "}
            </div>{" "}
            <div
              style={{
                background: "#ffffff",
                borderRadius: "28px",
                padding: "28px",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              <span
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "14px",
                  background: "#dbe7f7",
                  color: "#2360b8",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: "700",
                }}
              >
                2
              </span>{" "}
              <h3 style={{ margin: "0", fontSize: "19px", fontWeight: "500" }}>Halogen or LED?</h3>{" "}
              <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.6", color: "#5b6470" }}>
                Many 4x4s came with both types. Match the bulb type on your old light, or send us a photo.
              </p>{" "}
            </div>{" "}
            <div
              style={{
                background: "#ffffff",
                borderRadius: "28px",
                padding: "28px",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              <span
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "14px",
                  background: "#dbe7f7",
                  color: "#2360b8",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: "700",
                }}
              >
                3
              </span>{" "}
              <h3 style={{ margin: "0", fontSize: "19px", fontWeight: "500" }}>Use the part number</h3>{" "}
              <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.6", color: "#5b6470" }}>
                The number on the back of the housing gives a perfect match. Search it on Shop parts.
              </p>{" "}
            </div>{" "}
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
