"use client";
// Generated from overland4x4-prototype/cart.html — same markup, styles and behaviour as the prototype.
import Link from "next/link";
import SiteFooter from "@/components/layout/SiteFooter";
import { DCLogic, useDC } from "@/proto/runtime";

class CartLogic extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { inCart: [true, true, true], qty: [1, 1, 2], dl: 0, fit: false, code: false };
  }
  renderVals() {
    const st = this.state || {};
    const inCart = st.inCart || [true, true, true];
    const qty = st.qty || [1, 1, 2];
    const max = [1, 1, 2];
    const v = {};
    let count = 0;
    for (let k = 0; k < 3; k++) {
      v["in" + k] = !!inCart[k];
      if (inCart[k]) count += qty[k];
      v["qty" + k] = String(qty[k]);
      v["decOp" + k] = qty[k] <= 1 ? "0.4" : "1";
      v["incOp" + k] = qty[k] >= max[k] ? "0.4" : "1";
      v["dec" + k] = () => {
        const q = qty.slice();
        q[k] = Math.max(1, q[k] - 1);
        this.setState({ qty: q });
      };
      v["inc" + k] = () => {
        const q = qty.slice();
        q[k] = Math.min(max[k], q[k] + 1);
        this.setState({ qty: q });
      };
      v["rm" + k] = () => {
        const c = inCart.slice();
        c[k] = false;
        this.setState({ inCart: c });
      };
    }
    const dl = st.dl || 0;
    for (let k = 0; k < 2; k++) {
      const on = dl === k;
      v["dl" + k] = () => this.setState({ dl: k });
      v["dlbd" + k] = on ? "#2b6cc4" : "#e2e5ea";
      v["dlbg" + k] = on ? "#f3f7fd" : "#ffffff";
      v["dlrd" + k] = on ? "#2b6cc4" : "#c9ced6";
      v["dldot" + k] = on ? "#2b6cc4" : "transparent";
    }
    const fit = !!st.fit;
    return {
      ...v,
      itemCount: count + (count === 1 ? " item" : " items"),
      hasItems: count > 0,
      isEmpty: count === 0,
      restore: () => this.setState({ inCart: [true, true, true] }),
      dlLabel: dl === 0 ? "Delivery" : "Click & collect",
      dlPrice: dl === 0 ? "[PRICE]" : "Free",
      toggleFit: () => this.setState({ fit: !fit }),
      fitOn: fit,
      fitBd: fit ? "#2b6cc4" : "#e2e5ea",
      fitBg: fit ? "#f3f7fd" : "#ffffff",
      swBg: fit ? "#2b6cc4" : "#c9ced6",
      swX: fit ? "23px" : "3px",
      codeOn: !!st.code,
      codeBtn: st.code ? "Applied" : "Apply",
      applyCode: (e) => {
        if (e && e.preventDefault) e.preventDefault();
        this.setState({ code: true });
      },
      cart: String(count),
    };
  }
}

export default function CartView() {
  const v = useDC(CartLogic);
  return (
    <>
      <div style={{ width: "100%", background: "#f1f3f6" }}>
        <section aria-label="Cart" style={{ padding: "16px 16px 0" }}>
          <div
            className="page-hero"
            style={{
              position: "relative",
              borderRadius: "32px",
              overflow: "hidden",
              background: "#0f1216",
              paddingBottom: "130px",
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
                objectPosition: "70% 70%",
                opacity: "0.4",
              }}
            />{" "}
            <div
              style={{
                position: "absolute",
                inset: "0",
                background:
                  "linear-gradient(90deg, rgba(8,10,14,0.92) 0%, rgba(8,10,14,0.65) 60%, rgba(8,10,14,0.4) 100%)",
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
                  aria-current="page"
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
                alignItems: "flex-end",
                justifyContent: "space-between",
                gap: "24px",
                color: "#ffffff",
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                <nav
                  aria-label="Breadcrumb"
                  style={{ display: "flex", gap: "8px", fontSize: "14px", color: "rgba(255,255,255,0.7)" }}
                >
                  <Link href="/" style={{ color: "rgba(255,255,255,0.85)", textDecoration: "none" }}>
                    Home
                  </Link>
                  <span>/</span>
                  <span style={{ color: "#ffffff" }}>Cart</span>
                </nav>{" "}
                <h1
                  style={{
                    margin: "0",
                    fontSize: "clamp(40px, 5vw, 68px)",
                    lineHeight: "1",
                    fontWeight: "700",
                    letterSpacing: "-2px",
                  }}
                >
                  {"Your cart "}
                  <span style={{ color: "rgba(255,255,255,0.5)", fontWeight: "500" }}>{`(${v.itemCount ?? ""})`}</span>
                </h1>{" "}
              </div>{" "}
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "4px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span
                    style={{
                      width: "32px",
                      height: "32px",
                      borderRadius: "999px",
                      background: "#ffffff",
                      color: "#1b1f24",
                      fontSize: "14px",
                      fontWeight: "700",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    1
                  </span>{" "}
                  <span style={{ fontSize: "15px", fontWeight: "500", color: "#ffffff" }}>Cart</span>{" "}
                  <span
                    style={{ width: "40px", height: "2px", background: "rgba(255,255,255,0.25)", margin: "0 6px" }}
                  />{" "}
                </div>{" "}
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span
                    style={{
                      width: "32px",
                      height: "32px",
                      borderRadius: "999px",
                      background: "rgba(255,255,255,0.14)",
                      color: "#ffffff",
                      fontSize: "14px",
                      fontWeight: "700",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    2
                  </span>{" "}
                  <span style={{ fontSize: "15px", fontWeight: "500", color: "rgba(255,255,255,0.65)" }}>Delivery</span>{" "}
                  <span
                    style={{ width: "40px", height: "2px", background: "rgba(255,255,255,0.25)", margin: "0 6px" }}
                  />{" "}
                </div>{" "}
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span
                    style={{
                      width: "32px",
                      height: "32px",
                      borderRadius: "999px",
                      background: "rgba(255,255,255,0.14)",
                      color: "#ffffff",
                      fontSize: "14px",
                      fontWeight: "700",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    3
                  </span>{" "}
                  <span style={{ fontSize: "15px", fontWeight: "500", color: "rgba(255,255,255,0.65)" }}>Payment</span>{" "}
                  <span
                    style={{ width: "40px", height: "2px", background: "rgba(255,255,255,0.25)", margin: "0 6px" }}
                  />{" "}
                </div>{" "}
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span
                    style={{
                      width: "32px",
                      height: "32px",
                      borderRadius: "999px",
                      background: "rgba(255,255,255,0.14)",
                      color: "#ffffff",
                      fontSize: "14px",
                      fontWeight: "700",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    4
                  </span>{" "}
                  <span style={{ fontSize: "15px", fontWeight: "500", color: "rgba(255,255,255,0.65)" }}>
                    Done
                  </span>{" "}
                </div>
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </section>{" "}
        <section
          style={{ position: "relative", zIndex: "5", maxWidth: "var(--page-max)", margin: "-90px auto 0", padding: "0 24px" }}
        >
          {v.hasItems ? (
            <>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", gap: "24px" }}>
                <div
                  style={{ flex: "3 1 600px", minWidth: "0", display: "flex", flexDirection: "column", gap: "20px" }}
                >
                  <div
                    style={{
                      background: "#ffffff",
                      borderRadius: "32px",
                      padding: "12px 28px 16px",
                      boxShadow: "0 24px 64px rgba(15,18,22,0.10)",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "10px",
                        padding: "14px 0 6px",
                      }}
                    >
                      <h2 style={{ margin: "0", fontSize: "22px", fontWeight: "700" }}>Items</h2>{" "}
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "8px",
                          padding: "6px 12px",
                          borderRadius: "999px",
                          background: "#e9f5eb",
                          fontSize: "14px",
                          fontWeight: "500",
                        }}
                      >
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#3fa34d"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M5 12l5 5 9-10" />
                        </svg>
                        Everything fits your 2018 Toyota Hilux
                      </span>{" "}
                    </div>{" "}
                    {v.in0 ? (
                      <>
                        <article
                          style={{
                            display: "flex",
                            flexWrap: "wrap",
                            alignItems: "center",
                            gap: "20px",
                            padding: "18px 0",
                            borderBottom: "1px solid #e2e5ea",
                          }}
                        >
                          <Link
                            href="/part-details"
                            style={{
                              width: "128px",
                              height: "104px",
                              borderRadius: "20px",
                              background: "#e8eef8",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              flex: "none",
                            }}
                          >
                            <img
                              src="/assets/part-headlight.svg"
                              alt=""
                              style={{ width: "80%", height: "80%", objectFit: "contain" }}
                            />
                          </Link>{" "}
                          <div
                            style={{
                              flex: "1 1 220px",
                              minWidth: "0",
                              display: "flex",
                              flexDirection: "column",
                              gap: "6px",
                            }}
                          >
                            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                              <span
                                style={{
                                  padding: "3px 10px",
                                  borderRadius: "999px",
                                  background: "#f1f3f6",
                                  fontSize: "12px",
                                  fontWeight: "500",
                                }}
                              >
                                Checked
                              </span>
                              <span
                                style={{
                                  padding: "3px 10px",
                                  borderRadius: "999px",
                                  background: "#e9f5eb",
                                  fontSize: "12px",
                                  fontWeight: "500",
                                }}
                              >
                                ✓ Fits your Hilux
                              </span>
                            </div>{" "}
                            <h3 style={{ margin: "0", fontSize: "18px", fontWeight: "500" }}>
                              <Link href="/part-details" style={{ color: "inherit", textDecoration: "none" }}>
                                Headlight assembly, left side
                              </Link>
                            </h3>{" "}
                            <span style={{ fontSize: "14px", color: "#5b6470" }}>
                              Toyota Hilux · 2016–2020 · 1 in stock
                            </span>{" "}
                          </div>{" "}
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "4px",
                              padding: "4px",
                              borderRadius: "999px",
                              background: "#f1f3f6",
                            }}
                          >
                            <button
                              type="button"
                              className="qbtn"
                              aria-label="Decrease quantity"
                              onClick={v.dec0}
                              style={{
                                width: "36px",
                                height: "36px",
                                borderRadius: "999px",
                                border: "0",
                                background: "#ffffff",
                                color: "#1b1f24",
                                font: "inherit",
                                fontSize: "18px",
                                cursor: "pointer",
                                opacity: v.decOp0,
                              }}
                            >
                              −
                            </button>{" "}
                            <span style={{ minWidth: "28px", textAlign: "center", fontWeight: "500" }}>{v.qty0}</span>{" "}
                            <button
                              type="button"
                              className="qbtn"
                              aria-label="Increase quantity"
                              onClick={v.inc0}
                              style={{
                                width: "36px",
                                height: "36px",
                                borderRadius: "999px",
                                border: "0",
                                background: "#ffffff",
                                color: "#1b1f24",
                                font: "inherit",
                                fontSize: "18px",
                                cursor: "pointer",
                                opacity: v.incOp0,
                              }}
                            >
                              +
                            </button>{" "}
                          </div>{" "}
                          <span style={{ minWidth: "90px", textAlign: "right", fontSize: "18px", fontWeight: "700" }}>
                            [PRICE]
                          </span>{" "}
                          <button
                            type="button"
                            className="rm"
                            aria-label="Remove Headlight assembly, left side"
                            onClick={v.rm0}
                            style={{
                              width: "44px",
                              height: "44px",
                              borderRadius: "999px",
                              border: "0",
                              background: "transparent",
                              color: "#5b6470",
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
                              <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />
                            </svg>
                          </button>{" "}
                        </article>{" "}
                      </>
                    ) : null}{" "}
                    {v.in1 ? (
                      <>
                        <article
                          style={{
                            display: "flex",
                            flexWrap: "wrap",
                            alignItems: "center",
                            gap: "20px",
                            padding: "18px 0",
                            borderBottom: "1px solid #e2e5ea",
                          }}
                        >
                          <Link
                            href="/part-details"
                            style={{
                              width: "128px",
                              height: "104px",
                              borderRadius: "20px",
                              background: "#fbefe2",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              flex: "none",
                            }}
                          >
                            <img
                              src="/assets/part-foglight.svg"
                              alt=""
                              style={{ width: "80%", height: "80%", objectFit: "contain" }}
                            />
                          </Link>{" "}
                          <div
                            style={{
                              flex: "1 1 220px",
                              minWidth: "0",
                              display: "flex",
                              flexDirection: "column",
                              gap: "6px",
                            }}
                          >
                            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                              <span
                                style={{
                                  padding: "3px 10px",
                                  borderRadius: "999px",
                                  background: "#f1f3f6",
                                  fontSize: "12px",
                                  fontWeight: "500",
                                }}
                              >
                                Pair
                              </span>
                              <span
                                style={{
                                  padding: "3px 10px",
                                  borderRadius: "999px",
                                  background: "#e9f5eb",
                                  fontSize: "12px",
                                  fontWeight: "500",
                                }}
                              >
                                ✓ Fits your Hilux
                              </span>
                            </div>{" "}
                            <h3 style={{ margin: "0", fontSize: "18px", fontWeight: "500" }}>
                              <Link href="/part-details" style={{ color: "inherit", textDecoration: "none" }}>
                                Fog lights with bezels, pair
                              </Link>
                            </h3>{" "}
                            <span style={{ fontSize: "14px", color: "#5b6470" }}>
                              Toyota Hilux · 2016–2020 · 1 in stock
                            </span>{" "}
                          </div>{" "}
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "4px",
                              padding: "4px",
                              borderRadius: "999px",
                              background: "#f1f3f6",
                            }}
                          >
                            <button
                              type="button"
                              className="qbtn"
                              aria-label="Decrease quantity"
                              onClick={v.dec1}
                              style={{
                                width: "36px",
                                height: "36px",
                                borderRadius: "999px",
                                border: "0",
                                background: "#ffffff",
                                color: "#1b1f24",
                                font: "inherit",
                                fontSize: "18px",
                                cursor: "pointer",
                                opacity: v.decOp1,
                              }}
                            >
                              −
                            </button>{" "}
                            <span style={{ minWidth: "28px", textAlign: "center", fontWeight: "500" }}>{v.qty1}</span>{" "}
                            <button
                              type="button"
                              className="qbtn"
                              aria-label="Increase quantity"
                              onClick={v.inc1}
                              style={{
                                width: "36px",
                                height: "36px",
                                borderRadius: "999px",
                                border: "0",
                                background: "#ffffff",
                                color: "#1b1f24",
                                font: "inherit",
                                fontSize: "18px",
                                cursor: "pointer",
                                opacity: v.incOp1,
                              }}
                            >
                              +
                            </button>{" "}
                          </div>{" "}
                          <span style={{ minWidth: "90px", textAlign: "right", fontSize: "18px", fontWeight: "700" }}>
                            [PRICE]
                          </span>{" "}
                          <button
                            type="button"
                            className="rm"
                            aria-label="Remove Fog lights with bezels, pair"
                            onClick={v.rm1}
                            style={{
                              width: "44px",
                              height: "44px",
                              borderRadius: "999px",
                              border: "0",
                              background: "transparent",
                              color: "#5b6470",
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
                              <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />
                            </svg>
                          </button>{" "}
                        </article>{" "}
                      </>
                    ) : null}{" "}
                    {v.in2 ? (
                      <>
                        <article
                          style={{
                            display: "flex",
                            flexWrap: "wrap",
                            alignItems: "center",
                            gap: "20px",
                            padding: "18px 0",
                            borderBottom: "1px solid #e2e5ea",
                          }}
                        >
                          <Link
                            href="/part-details"
                            style={{
                              width: "128px",
                              height: "104px",
                              borderRadius: "20px",
                              background: "#fbefe2",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              flex: "none",
                            }}
                          >
                            <img
                              src="/assets/part-suspension.svg"
                              alt=""
                              style={{ width: "80%", height: "80%", objectFit: "contain" }}
                            />
                          </Link>{" "}
                          <div
                            style={{
                              flex: "1 1 220px",
                              minWidth: "0",
                              display: "flex",
                              flexDirection: "column",
                              gap: "6px",
                            }}
                          >
                            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                              <span
                                style={{
                                  padding: "3px 10px",
                                  borderRadius: "999px",
                                  background: "#f1f3f6",
                                  fontSize: "12px",
                                  fontWeight: "500",
                                }}
                              >
                                Tested
                              </span>
                              <span
                                style={{
                                  padding: "3px 10px",
                                  borderRadius: "999px",
                                  background: "#e9f5eb",
                                  fontSize: "12px",
                                  fontWeight: "500",
                                }}
                              >
                                ✓ Fits your Hilux
                              </span>
                            </div>{" "}
                            <h3 style={{ margin: "0", fontSize: "18px", fontWeight: "500" }}>
                              <Link href="/part-details" style={{ color: "inherit", textDecoration: "none" }}>
                                Front coil-over struts
                              </Link>
                            </h3>{" "}
                            <span style={{ fontSize: "14px", color: "#5b6470" }}>
                              Toyota Hilux · 2015–2020 · 2 in stock
                            </span>{" "}
                          </div>{" "}
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "4px",
                              padding: "4px",
                              borderRadius: "999px",
                              background: "#f1f3f6",
                            }}
                          >
                            <button
                              type="button"
                              className="qbtn"
                              aria-label="Decrease quantity"
                              onClick={v.dec2}
                              style={{
                                width: "36px",
                                height: "36px",
                                borderRadius: "999px",
                                border: "0",
                                background: "#ffffff",
                                color: "#1b1f24",
                                font: "inherit",
                                fontSize: "18px",
                                cursor: "pointer",
                                opacity: v.decOp2,
                              }}
                            >
                              −
                            </button>{" "}
                            <span style={{ minWidth: "28px", textAlign: "center", fontWeight: "500" }}>{v.qty2}</span>{" "}
                            <button
                              type="button"
                              className="qbtn"
                              aria-label="Increase quantity"
                              onClick={v.inc2}
                              style={{
                                width: "36px",
                                height: "36px",
                                borderRadius: "999px",
                                border: "0",
                                background: "#ffffff",
                                color: "#1b1f24",
                                font: "inherit",
                                fontSize: "18px",
                                cursor: "pointer",
                                opacity: v.incOp2,
                              }}
                            >
                              +
                            </button>{" "}
                          </div>{" "}
                          <span style={{ minWidth: "90px", textAlign: "right", fontSize: "18px", fontWeight: "700" }}>
                            [PRICE]
                          </span>{" "}
                          <button
                            type="button"
                            className="rm"
                            aria-label="Remove Front coil-over struts"
                            onClick={v.rm2}
                            style={{
                              width: "44px",
                              height: "44px",
                              borderRadius: "999px",
                              border: "0",
                              background: "transparent",
                              color: "#5b6470",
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
                              <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />
                            </svg>
                          </button>{" "}
                        </article>{" "}
                      </>
                    ) : null}{" "}
                    <Link
                      href="/shop"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "8px",
                        marginTop: "14px",
                        fontSize: "15px",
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
                      Continue shopping
                    </Link>{" "}
                  </div>{" "}
                  <div
                    style={{
                      background: "#ffffff",
                      borderRadius: "32px",
                      padding: "24px 28px",
                      display: "flex",
                      flexDirection: "column",
                      gap: "14px",
                    }}
                  >
                    <h2 style={{ margin: "0", fontSize: "22px", fontWeight: "700" }}>How do you want it?</h2>{" "}
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                      <button
                        type="button"
                        className="opt"
                        onClick={v.dl0}
                        style={{
                          flex: "1 1 240px",
                          padding: "16px",
                          borderRadius: "20px",
                          border: `2px solid ${v.dlbd0 ?? ""}`,
                          background: v.dlbg0,
                          font: "inherit",
                          color: "#1b1f24",
                          textAlign: "left",
                          display: "flex",
                          alignItems: "flex-start",
                          gap: "12px",
                          cursor: "pointer",
                        }}
                      >
                        <span
                          style={{
                            width: "22px",
                            height: "22px",
                            borderRadius: "999px",
                            border: `2px solid ${v.dlrd0 ?? ""}`,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flex: "none",
                            marginTop: "2px",
                          }}
                        >
                          <span
                            style={{ width: "10px", height: "10px", borderRadius: "999px", background: v.dldot0 }}
                          />
                        </span>{" "}
                        <span style={{ flex: "1", display: "flex", flexDirection: "column", gap: "2px" }}>
                          <span style={{ display: "flex", alignItems: "center", gap: "8px", fontWeight: "500" }}>
                            <svg
                              width="18"
                              height="18"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="#2360b8"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <path d="M3 6h11v10H3zM14 10h4l3 3v3h-7" />
                              <circle cx="7" cy="18" r="2" />
                              <circle cx="17" cy="18" r="2" />
                            </svg>
                            Nationwide delivery
                          </span>
                          <span style={{ fontSize: "14px", color: "#5b6470" }}>[X–Y] working days, tracked</span>
                        </span>{" "}
                        <span style={{ fontWeight: "500" }}>[PRICE]</span>{" "}
                      </button>{" "}
                      <button
                        type="button"
                        className="opt"
                        onClick={v.dl1}
                        style={{
                          flex: "1 1 240px",
                          padding: "16px",
                          borderRadius: "20px",
                          border: `2px solid ${v.dlbd1 ?? ""}`,
                          background: v.dlbg1,
                          font: "inherit",
                          color: "#1b1f24",
                          textAlign: "left",
                          display: "flex",
                          alignItems: "flex-start",
                          gap: "12px",
                          cursor: "pointer",
                        }}
                      >
                        <span
                          style={{
                            width: "22px",
                            height: "22px",
                            borderRadius: "999px",
                            border: `2px solid ${v.dlrd1 ?? ""}`,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flex: "none",
                            marginTop: "2px",
                          }}
                        >
                          <span
                            style={{ width: "10px", height: "10px", borderRadius: "999px", background: v.dldot1 }}
                          />
                        </span>{" "}
                        <span style={{ flex: "1", display: "flex", flexDirection: "column", gap: "2px" }}>
                          <span style={{ display: "flex", alignItems: "center", gap: "8px", fontWeight: "500" }}>
                            <svg
                              width="18"
                              height="18"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="#2360b8"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z" />
                              <circle cx="12" cy="9" r="2.5" />
                            </svg>
                            {"Click & collect"}
                          </span>
                          <span style={{ fontSize: "14px", color: "#5b6470" }}>From the yard, [CITY]</span>
                        </span>{" "}
                        <span style={{ fontWeight: "500" }}>Free</span>{" "}
                      </button>{" "}
                    </div>{" "}
                    <button
                      type="button"
                      onClick={v.toggleFit}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "14px",
                        padding: "16px",
                        borderRadius: "20px",
                        border: `2px solid ${v.fitBd ?? ""}`,
                        background: v.fitBg,
                        font: "inherit",
                        textAlign: "left",
                        cursor: "pointer",
                        color: "#1b1f24",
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
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M15 4a5 5 0 0 0-4.6 7L3 18.4 5.6 21l7.4-7.4A5 5 0 0 0 20 9l-3 3-3-1-1-3z" />
                        </svg>
                      </span>{" "}
                      <span style={{ flex: "1", display: "flex", flexDirection: "column", gap: "2px" }}>
                        <span style={{ fontWeight: "500" }}>Add workshop fitting</span>
                        <span style={{ fontSize: "14px", color: "#5b6470" }}>
                          Fitted at our on-site workshop. Bring your vehicle to the yard once your order is ready.
                        </span>
                      </span>{" "}
                      <span
                        style={{
                          width: "48px",
                          height: "28px",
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
                            width: "22px",
                            height: "22px",
                            borderRadius: "999px",
                            background: "#ffffff",
                            boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
                            transition: "left .2s",
                          }}
                        />
                      </span>{" "}
                    </button>{" "}
                  </div>{" "}
                </div>{" "}
                <aside
                  aria-label="Order summary"
                  style={{
                    flex: "2 1 340px",
                    minWidth: "0",
                    background: "#ffffff",
                    borderRadius: "32px",
                    padding: "28px",
                    boxShadow: "0 24px 64px rgba(15,18,22,0.10)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "16px",
                  }}
                >
                  <h2 style={{ margin: "0", fontSize: "22px", fontWeight: "700" }}>Order summary</h2>{" "}
                  <div style={{ display: "flex", flexDirection: "column", gap: "12px", fontSize: "16px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span style={{ color: "#5b6470" }}>{`Subtotal (${v.itemCount ?? ""})`}</span>
                      <span style={{ fontWeight: "500" }}>[SUBTOTAL]</span>
                    </div>{" "}
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span style={{ color: "#5b6470" }}>{v.dlLabel}</span>
                      <span style={{ fontWeight: "500" }}>{v.dlPrice}</span>
                    </div>{" "}
                    {v.fitOn ? (
                      <>
                        <div style={{ display: "flex", justifyContent: "space-between" }}>
                          <span style={{ color: "#5b6470" }}>Workshop fitting</span>
                          <span style={{ fontWeight: "500" }}>[PRICE]</span>
                        </div>
                      </>
                    ) : null}{" "}
                    {v.codeOn ? (
                      <>
                        <div style={{ display: "flex", justifyContent: "space-between", color: "#2f8a3b" }}>
                          <span>Discount (OVERLAND10)</span>
                          <span style={{ fontWeight: "500" }}>−[DISCOUNT]</span>
                        </div>
                      </>
                    ) : null}{" "}
                  </div>{" "}
                  <form
                    onSubmit={v.applyCode}
                    style={{
                      display: "flex",
                      gap: "8px",
                      padding: "6px",
                      borderRadius: "999px",
                      background: "#f1f3f6",
                    }}
                  >
                    <label htmlFor="cart-code" style={{ position: "absolute", left: "-9999px" }}>
                      Discount code
                    </label>{" "}
                    <input
                      id="cart-code"
                      type="text"
                      placeholder="Discount code"
                      style={{
                        flex: "1",
                        minWidth: "0",
                        border: "0",
                        background: "transparent",
                        font: "inherit",
                        fontSize: "15px",
                        padding: "0 14px",
                        outline: "none",
                      }}
                    />{" "}
                    <button
                      type="submit"
                      style={{
                        height: "44px",
                        padding: "0 18px",
                        borderRadius: "999px",
                        border: "0",
                        background: "#1b1f24",
                        color: "#ffffff",
                        font: "inherit",
                        fontWeight: "500",
                        cursor: "pointer",
                      }}
                    >
                      {v.codeBtn}
                    </button>{" "}
                  </form>{" "}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "baseline",
                      paddingTop: "16px",
                      borderTop: "1px solid #e2e5ea",
                    }}
                  >
                    <span style={{ fontSize: "18px", fontWeight: "500" }}>Total</span>{" "}
                    <span style={{ fontSize: "32px", fontWeight: "700", letterSpacing: "-1px" }}>[TOTAL]</span>{" "}
                  </div>{" "}
                  <Link
                    href="/login"
                    style={{
                      height: "64px",
                      borderRadius: "999px",
                      background: "#2b6cc4",
                      color: "#ffffff",
                      textDecoration: "none",
                      fontSize: "18px",
                      fontWeight: "500",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "10px",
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
                      <rect x="5" y="11" width="14" height="10" rx="2" />
                      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                    </svg>
                    Checkout securely
                  </Link>{" "}
                  <Link
                    href="/contact"
                    style={{
                      height: "52px",
                      borderRadius: "999px",
                      border: "1px solid #c9ced6",
                      color: "#1b1f24",
                      textDecoration: "none",
                      fontWeight: "500",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "8px",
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
                    Order on WhatsApp instead
                  </Link>{" "}
                  <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "6px" }}>
                    <span
                      style={{
                        padding: "5px 12px",
                        borderRadius: "999px",
                        background: "#f1f3f6",
                        fontSize: "13px",
                        color: "#3a3f47",
                      }}
                    >
                      Card
                    </span>{" "}
                    <span
                      style={{
                        padding: "5px 12px",
                        borderRadius: "999px",
                        background: "#f1f3f6",
                        fontSize: "13px",
                        color: "#3a3f47",
                      }}
                    >
                      Bank transfer
                    </span>{" "}
                    <span
                      style={{
                        padding: "5px 12px",
                        borderRadius: "999px",
                        background: "#f1f3f6",
                        fontSize: "13px",
                        color: "#3a3f47",
                      }}
                    >
                      Cash on collection
                    </span>{" "}
                  </div>{" "}
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "10px",
                      paddingTop: "14px",
                      borderTop: "1px solid #e2e5ea",
                      fontSize: "14px",
                      color: "#3a3f47",
                    }}
                  >
                    <span style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#2360b8"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
                        <path d="M8.5 12l2.5 2.5 4.5-5" />
                      </svg>
                      [X]-day warranty on every part
                    </span>{" "}
                    <span style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#2360b8"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <rect x="5" y="11" width="14" height="10" rx="2" />
                        <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                      </svg>
                      Secure, encrypted payment
                    </span>{" "}
                  </div>{" "}
                </aside>{" "}
              </div>{" "}
            </>
          ) : null}{" "}
          {v.isEmpty ? (
            <>
              <div
                style={{
                  background: "#ffffff",
                  borderRadius: "32px",
                  padding: "64px 24px",
                  boxShadow: "0 24px 64px rgba(15,18,22,0.10)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "14px",
                  textAlign: "center",
                }}
              >
                <span
                  style={{
                    width: "96px",
                    height: "96px",
                    borderRadius: "999px",
                    background: "#f1f3f6",
                    color: "#5b6470",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    width="40"
                    height="40"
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
                </span>{" "}
                <h2 style={{ margin: "0", fontSize: "28px", fontWeight: "700" }}>Your cart is empty</h2>{" "}
                <p style={{ margin: "0", fontSize: "16px", color: "#5b6470", maxWidth: "420px" }}>
                  Find parts that fit your 2018 Toyota Hilux, or ask us to look for one.
                </p>{" "}
                <div
                  style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "10px", marginTop: "6px" }}
                >
                  <Link
                    href="/shop"
                    style={{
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
                    Shop parts
                  </Link>{" "}
                  <button
                    type="button"
                    onClick={v.restore}
                    style={{
                      height: "52px",
                      padding: "0 24px",
                      borderRadius: "999px",
                      border: "1px solid #c9ced6",
                      background: "#ffffff",
                      color: "#1b1f24",
                      font: "inherit",
                      fontWeight: "500",
                      cursor: "pointer",
                    }}
                  >
                    Undo remove
                  </button>{" "}
                </div>{" "}
              </div>{" "}
            </>
          ) : null}{" "}
        </section>{" "}
        <section style={{ maxWidth: "var(--page-max)", margin: "0 auto", padding: "80px 24px 0" }}>
          <h2
            style={{
              margin: "0 0 20px",
              fontSize: "clamp(26px, 2.8vw, 36px)",
              fontWeight: "700",
              letterSpacing: "-1px",
            }}
          >
            You might also need
          </h2>{" "}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "16px" }}>
            <Link
              href="/part-details"
              className="lift"
              style={{
                background: "#ffffff",
                borderRadius: "24px",
                padding: "10px",
                textDecoration: "none",
                color: "#1b1f24",
                display: "flex",
                alignItems: "center",
                gap: "14px",
              }}
            >
              <span
                style={{
                  width: "84px",
                  height: "72px",
                  borderRadius: "16px",
                  background: "#eef0f3",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flex: "none",
                }}
              >
                <img
                  src="/assets/part-taillight.svg"
                  alt=""
                  style={{ width: "80%", height: "80%", objectFit: "contain" }}
                />
              </span>{" "}
              <span style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={{ fontSize: "15px", fontWeight: "500" }}>Tail light, right side</span>
                <span style={{ fontSize: "13px", color: "#5b6470" }}>Hilux 2016–2020</span>
                <span style={{ fontSize: "15px", fontWeight: "700" }}>[PRICE]</span>
              </span>{" "}
              <span
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "999px",
                  background: "#2b6cc4",
                  color: "#ffffff",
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
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </span>{" "}
            </Link>{" "}
            <Link
              href="/part-details"
              className="lift"
              style={{
                background: "#ffffff",
                borderRadius: "24px",
                padding: "10px",
                textDecoration: "none",
                color: "#1b1f24",
                display: "flex",
                alignItems: "center",
                gap: "14px",
              }}
            >
              <span
                style={{
                  width: "84px",
                  height: "72px",
                  borderRadius: "16px",
                  background: "#fbefe2",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flex: "none",
                }}
              >
                <img
                  src="/assets/part-indicator.svg"
                  alt=""
                  style={{ width: "80%", height: "80%", objectFit: "contain" }}
                />
              </span>{" "}
              <span style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={{ fontSize: "15px", fontWeight: "500" }}>Mirror indicator, right</span>
                <span style={{ fontSize: "13px", color: "#5b6470" }}>Hilux 2016–2020</span>
                <span style={{ fontSize: "15px", fontWeight: "700" }}>[PRICE]</span>
              </span>{" "}
              <span
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "999px",
                  background: "#2b6cc4",
                  color: "#ffffff",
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
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </span>{" "}
            </Link>{" "}
            <Link
              href="/part-details"
              className="lift"
              style={{
                background: "#ffffff",
                borderRadius: "24px",
                padding: "10px",
                textDecoration: "none",
                color: "#1b1f24",
                display: "flex",
                alignItems: "center",
                gap: "14px",
              }}
            >
              <span
                style={{
                  width: "84px",
                  height: "72px",
                  borderRadius: "16px",
                  background: "#e8eef8",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flex: "none",
                }}
              >
                <img
                  src="/assets/part-mirror.svg"
                  alt=""
                  style={{ width: "80%", height: "80%", objectFit: "contain" }}
                />
              </span>{" "}
              <span style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={{ fontSize: "15px", fontWeight: "500" }}>Side mirror, power fold</span>
                <span style={{ fontSize: "13px", color: "#5b6470" }}>Hilux 2016–2020</span>
                <span style={{ fontSize: "15px", fontWeight: "700" }}>[PRICE]</span>
              </span>{" "}
              <span
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "999px",
                  background: "#2b6cc4",
                  color: "#ffffff",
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
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </span>{" "}
            </Link>{" "}
            <Link
              href="/part-details"
              className="lift"
              style={{
                background: "#ffffff",
                borderRadius: "24px",
                padding: "10px",
                textDecoration: "none",
                color: "#1b1f24",
                display: "flex",
                alignItems: "center",
                gap: "14px",
              }}
            >
              <span
                style={{
                  width: "84px",
                  height: "72px",
                  borderRadius: "16px",
                  background: "#e8eef8",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flex: "none",
                }}
              >
                <img
                  src="/assets/part-bullbar.svg"
                  alt=""
                  style={{ width: "80%", height: "80%", objectFit: "contain" }}
                />
              </span>{" "}
              <span style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={{ fontSize: "15px", fontWeight: "500" }}>Steel bull bar with lights</span>
                <span style={{ fontSize: "13px", color: "#5b6470" }}>Hilux 2016–2020</span>
                <span style={{ fontSize: "15px", fontWeight: "700" }}>[PRICE]</span>
              </span>{" "}
              <span
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "999px",
                  background: "#2b6cc4",
                  color: "#ffffff",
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
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </span>{" "}
            </Link>{" "}
          </div>{" "}
        </section>{" "}
        <SiteFooter />
      </div>{" "}
    </>
  );
}
