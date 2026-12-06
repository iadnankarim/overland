"use client";
// Generated from overland4x4-prototype/orders.html — same markup, styles and behaviour as the prototype.
import Link from "next/link";
import SiteFooter from "@/components/layout/SiteFooter";
import { DCLogic, useDC } from "@/proto/runtime";

class OrdersLogic extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { f: 0, open: [true, false, false, false] };
  }
  renderVals() {
    const st = this.state || {};
    const f = st.f || 0;
    const open = st.open || [true, false, false, false];
    const grp = [1, 1, 2, 3];
    const v = {};
    let shown = 0;
    const counts = [grp.length, 0, 0, 0];
    grp.forEach((g) => {
      counts[g]++;
    });
    for (let k = 0; k < grp.length; k++) {
      const on = f === 0 || grp[k] === f;
      v["os" + k] = on;
      if (on) shown++;
      v["oo" + k] = !!open[k];
      v["oxl" + k] = open[k] ? "Hide details" : "View details";
      v["ox" + k] = () => {
        const o = open.slice();
        o[k] = !o[k];
        this.setState({ open: o });
      };
    }
    for (let k = 0; k < 4; k++) {
      v["of" + k] = () => this.setState({ f: k });
      v["ofb" + k] = f === k ? "#1b1f24" : "transparent";
      v["ofc" + k] = f === k ? "#ffffff" : "#1b1f24";
      v["ofn" + k] = f === k ? "rgba(255,255,255,0.2)" : "#f1f3f6";
      v["ofcount" + k] = String(counts[k]);
    }
    return { ...v, oEmpty: shown === 0, cart: "0" };
  }
}

export default function OrdersView() {
  const v = useDC(OrdersLogic);
  return (
    <>
      <div style={{ width: "100%", background: "#f1f3f6" }}>
        <section aria-label="My orders" style={{ padding: "16px 16px 0" }}>
          <div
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
                  aria-current="page"
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "999px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#1b1f24",
                    background: "#ffffff",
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
                padding: "28px 32px 0",
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "20px",
                color: "#ffffff",
              }}
            >
              <span
                style={{
                  width: "84px",
                  height: "84px",
                  borderRadius: "999px",
                  background: "#2b6cc4",
                  color: "#ffffff",
                  fontSize: "30px",
                  fontWeight: "700",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: "4px solid rgba(255,255,255,0.25)",
                  flex: "none",
                }}
              >
                AK
              </span>{" "}
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <nav
                  aria-label="Breadcrumb"
                  style={{ display: "flex", gap: "8px", fontSize: "14px", color: "rgba(255,255,255,0.7)" }}
                >
                  <Link href="/" style={{ color: "rgba(255,255,255,0.85)", textDecoration: "none" }}>
                    Home
                  </Link>
                  <span>/</span>
                  <Link href="/profile" style={{ color: "rgba(255,255,255,0.85)", textDecoration: "none" }}>
                    My account
                  </Link>
                  <span>/</span>
                  <span style={{ color: "#ffffff" }}>My orders</span>
                </nav>{" "}
                <h1
                  style={{
                    margin: "0",
                    fontSize: "clamp(34px, 4vw, 56px)",
                    lineHeight: "1",
                    fontWeight: "700",
                    letterSpacing: "-1.5px",
                  }}
                >
                  My orders
                </h1>{" "}
                <p style={{ margin: "0", fontSize: "16px", color: "rgba(255,255,255,0.75)" }}>
                  Track deliveries, collect from the yard, and buy again.
                </p>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </section>{" "}
        <section
          style={{
            position: "relative",
            zIndex: "5",
            maxWidth: "var(--page-max)",
            margin: "-80px auto 0",
            padding: "0 24px",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-start",
            gap: "24px",
          }}
        >
          <aside
            aria-label="Account menu"
            style={{
              flex: "1 1 260px",
              maxWidth: "100%",
              background: "#ffffff",
              borderRadius: "28px",
              padding: "14px",
              boxShadow: "0 24px 64px rgba(15,18,22,0.10)",
              display: "flex",
              flexDirection: "column",
              gap: "4px",
            }}
          >
            <Link href="/profile" className="anav" style={{}}>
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
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
              </svg>
              My profile
            </Link>{" "}
            <Link
              href="/orders"
              className="anav"
              aria-current="page"
              style={{ background: "#1b1f24", color: "#ffffff" }}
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
                <path d="M3 7l9-4 9 4v10l-9 4-9-4z" />
                <path d="M3 7l9 4 9-4M12 11v10" />
              </svg>
              My orders
              <span
                style={{
                  marginLeft: "auto",
                  padding: "2px 10px",
                  borderRadius: "999px",
                  background: "#2b6cc4",
                  color: "#ffffff",
                  fontSize: "12px",
                }}
              >
                1 active
              </span>
            </Link>{" "}
            <Link href="/profile#garage" className="anav" style={{}}>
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
                <path d="M3 15l2-6h14l2 6v3H3z" />
                <circle cx="7" cy="18" r="2" />
                <circle cx="17" cy="18" r="2" />
              </svg>
              My garage
            </Link>{" "}
            <a href="#" className="anav" style={{}}>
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
                <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
              </svg>
              Saved parts
            </a>{" "}
            <Link href="/profile#addresses" className="anav" style={{}}>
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
                <path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z" />
                <circle cx="12" cy="9" r="2.5" />
              </svg>
              Addresses
            </Link>{" "}
            <div style={{ height: "1px", background: "#e2e5ea", margin: "8px 6px" }} />{" "}
            <Link href="/login" className="anav" style={{ color: "#c62f34" }}>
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
                <path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10" />
              </svg>
              Log out
            </Link>{" "}
          </aside>{" "}
          <div style={{ flex: "999 1 600px", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px" }}>
            <div
              style={{
                background: "#ffffff",
                borderRadius: "28px",
                padding: "8px",
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "6px",
              }}
            >
              <button
                type="button"
                onClick={v.of0}
                style={{
                  height: "44px",
                  padding: "0 18px",
                  borderRadius: "999px",
                  border: "0",
                  background: v.ofb0,
                  color: v.ofc0,
                  font: "inherit",
                  fontSize: "15px",
                  fontWeight: "500",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  cursor: "pointer",
                }}
              >
                All orders
                <span
                  style={{
                    minWidth: "22px",
                    height: "22px",
                    padding: "0 6px",
                    borderRadius: "999px",
                    background: v.ofn0,
                    fontSize: "12px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {v.ofcount0}
                </span>
              </button>{" "}
              <button
                type="button"
                onClick={v.of1}
                style={{
                  height: "44px",
                  padding: "0 18px",
                  borderRadius: "999px",
                  border: "0",
                  background: v.ofb1,
                  color: v.ofc1,
                  font: "inherit",
                  fontSize: "15px",
                  fontWeight: "500",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  cursor: "pointer",
                }}
              >
                In progress
                <span
                  style={{
                    minWidth: "22px",
                    height: "22px",
                    padding: "0 6px",
                    borderRadius: "999px",
                    background: v.ofn1,
                    fontSize: "12px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {v.ofcount1}
                </span>
              </button>{" "}
              <button
                type="button"
                onClick={v.of2}
                style={{
                  height: "44px",
                  padding: "0 18px",
                  borderRadius: "999px",
                  border: "0",
                  background: v.ofb2,
                  color: v.ofc2,
                  font: "inherit",
                  fontSize: "15px",
                  fontWeight: "500",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  cursor: "pointer",
                }}
              >
                Delivered
                <span
                  style={{
                    minWidth: "22px",
                    height: "22px",
                    padding: "0 6px",
                    borderRadius: "999px",
                    background: v.ofn2,
                    fontSize: "12px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {v.ofcount2}
                </span>
              </button>{" "}
              <button
                type="button"
                onClick={v.of3}
                style={{
                  height: "44px",
                  padding: "0 18px",
                  borderRadius: "999px",
                  border: "0",
                  background: v.ofb3,
                  color: v.ofc3,
                  font: "inherit",
                  fontSize: "15px",
                  fontWeight: "500",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  cursor: "pointer",
                }}
              >
                Cancelled
                <span
                  style={{
                    minWidth: "22px",
                    height: "22px",
                    padding: "0 6px",
                    borderRadius: "999px",
                    background: v.ofn3,
                    fontSize: "12px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {v.ofcount3}
                </span>
              </button>{" "}
              <label
                style={{
                  marginLeft: "auto",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  height: "44px",
                  padding: "0 16px",
                  borderRadius: "999px",
                  background: "#f1f3f6",
                  minWidth: "220px",
                }}
              >
                <svg
                  width="16"
                  height="16"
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
                <span style={{ position: "absolute", left: "-9999px" }}>Search orders</span>
                <input
                  type="search"
                  placeholder="Order number or part"
                  style={{
                    flex: "1",
                    minWidth: "0",
                    border: "0",
                    background: "transparent",
                    font: "inherit",
                    fontSize: "14px",
                    outline: "none",
                  }}
                />
              </label>{" "}
            </div>{" "}
            {v.os0 ? (
              <>
                <article
                  style={{
                    background: "#ffffff",
                    borderRadius: "28px",
                    padding: "24px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "18px",
                  }}
                >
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
                      <span style={{ fontSize: "19px", fontWeight: "700" }}>Order #OL-10482</span>
                      <span
                        style={{
                          padding: "5px 12px",
                          borderRadius: "999px",
                          background: "#2b6cc4",
                          color: "#ffffff",
                          fontSize: "13px",
                          fontWeight: "500",
                        }}
                      >
                        In transit
                      </span>
                    </div>{" "}
                    <span style={{ fontSize: "14px", color: "#5b6470" }}>Placed [DATE] · Nationwide delivery</span>{" "}
                  </div>{" "}
                  <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px" }}>
                    <div style={{ display: "flex", gap: "8px" }}>
                      <span
                        style={{
                          width: "64px",
                          height: "56px",
                          borderRadius: "14px",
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
                      </span>
                      <span
                        style={{
                          width: "64px",
                          height: "56px",
                          borderRadius: "14px",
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
                      </span>
                      <span
                        style={{
                          width: "64px",
                          height: "56px",
                          borderRadius: "14px",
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
                      </span>
                    </div>{" "}
                    <div style={{ flex: "1 1 200px", display: "flex", flexDirection: "column", gap: "4px" }}>
                      <span style={{ fontWeight: "500" }}>3 items · [TOTAL]</span>
                      <span style={{ fontSize: "14px", color: "#5b6470" }}>Arriving [DATE]</span>
                    </div>{" "}
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                      <button
                        type="button"
                        className="obtn"
                        onClick={v.ox0}
                        style={{
                          height: "44px",
                          padding: "0 18px",
                          borderRadius: "999px",
                          border: "1px solid #c9ced6",
                          background: "#ffffff",
                          color: "#1b1f24",
                          font: "inherit",
                          fontWeight: "500",
                          cursor: "pointer",
                        }}
                      >
                        {v.oxl0}
                      </button>{" "}
                      <a
                        href="#"
                        style={{
                          height: "44px",
                          padding: "0 18px",
                          borderRadius: "999px",
                          background: "#2b6cc4",
                          color: "#ffffff",
                          textDecoration: "none",
                          fontWeight: "500",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "8px",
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
                        Track order
                      </a>{" "}
                    </div>{" "}
                  </div>{" "}
                  {v.oo0 ? (
                    <>
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "16px",
                          paddingTop: "18px",
                          borderTop: "1px solid #e2e5ea",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "flex-start",
                            gap: "8px",
                            overflowX: "auto",
                            padding: "4px 2px 2px",
                          }}
                        >
                          <div
                            style={{
                              flex: "1 1 auto",
                              display: "flex",
                              alignItems: "center",
                              gap: "8px",
                              minWidth: "0",
                            }}
                          >
                            <span
                              style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}
                            >
                              <span
                                style={{
                                  width: "28px",
                                  height: "28px",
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
                                  width="14"
                                  height="14"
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
                              </span>
                              <span
                                style={{ fontSize: "12px", fontWeight: "500", color: "#1b1f24", whiteSpace: "nowrap" }}
                              >
                                Ordered
                              </span>
                            </span>
                            <span
                              style={{
                                flex: "1",
                                height: "3px",
                                borderRadius: "999px",
                                background: "#2b6cc4",
                                minWidth: "20px",
                              }}
                            />
                          </div>
                          <div
                            style={{
                              flex: "1 1 auto",
                              display: "flex",
                              alignItems: "center",
                              gap: "8px",
                              minWidth: "0",
                            }}
                          >
                            <span
                              style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}
                            >
                              <span
                                style={{
                                  width: "28px",
                                  height: "28px",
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
                                  width="14"
                                  height="14"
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
                              </span>
                              <span
                                style={{ fontSize: "12px", fontWeight: "500", color: "#1b1f24", whiteSpace: "nowrap" }}
                              >
                                Packed
                              </span>
                            </span>
                            <span
                              style={{
                                flex: "1",
                                height: "3px",
                                borderRadius: "999px",
                                background: "#2b6cc4",
                                minWidth: "20px",
                              }}
                            />
                          </div>
                          <div
                            style={{
                              flex: "1 1 auto",
                              display: "flex",
                              alignItems: "center",
                              gap: "8px",
                              minWidth: "0",
                            }}
                          >
                            <span
                              style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}
                            >
                              <span
                                style={{
                                  width: "28px",
                                  height: "28px",
                                  borderRadius: "999px",
                                  background: "#2b6cc4",
                                  color: "#ffffff",
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  flex: "none",
                                  boxShadow: "0 0 0 6px #dbe7f7",
                                }}
                              >
                                <svg
                                  width="14"
                                  height="14"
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
                              </span>
                              <span
                                style={{ fontSize: "12px", fontWeight: "500", color: "#1b1f24", whiteSpace: "nowrap" }}
                              >
                                Shipped
                              </span>
                            </span>
                            <span
                              style={{
                                flex: "1",
                                height: "3px",
                                borderRadius: "999px",
                                background: "#e2e5ea",
                                minWidth: "20px",
                              }}
                            />
                          </div>
                          <div
                            style={{
                              flex: "1 1 auto",
                              display: "flex",
                              alignItems: "center",
                              gap: "8px",
                              minWidth: "0",
                            }}
                          >
                            <span
                              style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}
                            >
                              <span
                                style={{
                                  width: "28px",
                                  height: "28px",
                                  borderRadius: "999px",
                                  background: "#e2e5ea",
                                  color: "#ffffff",
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  flex: "none",
                                }}
                              />
                              <span
                                style={{ fontSize: "12px", fontWeight: "500", color: "#5b6470", whiteSpace: "nowrap" }}
                              >
                                Out for delivery
                              </span>
                            </span>
                            <span
                              style={{
                                flex: "1",
                                height: "3px",
                                borderRadius: "999px",
                                background: "#e2e5ea",
                                minWidth: "20px",
                              }}
                            />
                          </div>
                          <div
                            style={{
                              flex: "0 1 auto",
                              display: "flex",
                              alignItems: "center",
                              gap: "8px",
                              minWidth: "0",
                            }}
                          >
                            <span
                              style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}
                            >
                              <span
                                style={{
                                  width: "28px",
                                  height: "28px",
                                  borderRadius: "999px",
                                  background: "#e2e5ea",
                                  color: "#ffffff",
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  flex: "none",
                                }}
                              />
                              <span
                                style={{ fontSize: "12px", fontWeight: "500", color: "#5b6470", whiteSpace: "nowrap" }}
                              >
                                Delivered
                              </span>
                            </span>
                          </div>
                        </div>{" "}
                        <div>
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "14px",
                              padding: "10px 0",
                              borderBottom: "1px solid #e2e5ea",
                            }}
                          >
                            <span
                              style={{
                                width: "56px",
                                height: "48px",
                                borderRadius: "12px",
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
                            </span>
                            <Link
                              href="/part-details"
                              style={{ flex: "1", color: "#1b1f24", textDecoration: "none", fontWeight: "500" }}
                            >
                              Headlight assembly, left side
                            </Link>
                            <span style={{ fontWeight: "500" }}>[PRICE]</span>
                          </div>
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "14px",
                              padding: "10px 0",
                              borderBottom: "1px solid #e2e5ea",
                            }}
                          >
                            <span
                              style={{
                                width: "56px",
                                height: "48px",
                                borderRadius: "12px",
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
                            </span>
                            <Link
                              href="/part-details"
                              style={{ flex: "1", color: "#1b1f24", textDecoration: "none", fontWeight: "500" }}
                            >
                              Fog lights with bezels, pair
                            </Link>
                            <span style={{ fontWeight: "500" }}>[PRICE]</span>
                          </div>
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "14px",
                              padding: "10px 0",
                              borderBottom: "1px solid #e2e5ea",
                            }}
                          >
                            <span
                              style={{
                                width: "56px",
                                height: "48px",
                                borderRadius: "12px",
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
                            </span>
                            <Link
                              href="/part-details"
                              style={{ flex: "1", color: "#1b1f24", textDecoration: "none", fontWeight: "500" }}
                            >
                              Front coil-over struts × 2
                            </Link>
                            <span style={{ fontWeight: "500" }}>[PRICE]</span>
                          </div>
                        </div>{" "}
                        <div
                          style={{
                            display: "flex",
                            flexWrap: "wrap",
                            justifyContent: "space-between",
                            alignItems: "center",
                            gap: "12px",
                          }}
                        >
                          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                            <a
                              href="#"
                              className="obtn"
                              style={{
                                height: "40px",
                                padding: "0 16px",
                                borderRadius: "999px",
                                border: "1px solid #e2e5ea",
                                color: "#1b1f24",
                                textDecoration: "none",
                                fontSize: "14px",
                                fontWeight: "500",
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "8px",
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
                                <path d="M6 3h9l4 4v14H6z" />
                                <path d="M14 3v5h5M9 13h7M9 17h7" />
                              </svg>
                              Invoice
                            </a>{" "}
                            <Link
                              href="/contact"
                              className="obtn"
                              style={{
                                height: "40px",
                                padding: "0 16px",
                                borderRadius: "999px",
                                border: "1px solid #e2e5ea",
                                color: "#1b1f24",
                                textDecoration: "none",
                                fontSize: "14px",
                                fontWeight: "500",
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "8px",
                              }}
                            >
                              <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="#3fa34d"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                              >
                                <path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z" />
                              </svg>
                              Help with this order
                            </Link>{" "}
                          </div>{" "}
                          <span style={{ fontSize: "16px" }}>
                            <span style={{ color: "#5b6470" }}>Total</span> <b style={{ fontWeight: "700" }}>[TOTAL]</b>
                          </span>{" "}
                        </div>{" "}
                      </div>{" "}
                    </>
                  ) : null}{" "}
                </article>{" "}
              </>
            ) : null}{" "}
            {v.os1 ? (
              <>
                <article
                  style={{
                    background: "#ffffff",
                    borderRadius: "28px",
                    padding: "24px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "18px",
                  }}
                >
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
                      <span style={{ fontSize: "19px", fontWeight: "700" }}>Order #OL-10377</span>
                      <span
                        style={{
                          padding: "5px 12px",
                          borderRadius: "999px",
                          background: "#f08c2e",
                          color: "#1b1f24",
                          fontSize: "13px",
                          fontWeight: "500",
                        }}
                      >
                        Ready to collect
                      </span>
                    </div>{" "}
                    <span style={{ fontSize: "14px", color: "#5b6470" }}>{"Placed [DATE] · Click & collect"}</span>{" "}
                  </div>{" "}
                  <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px" }}>
                    <div style={{ display: "flex", gap: "8px" }}>
                      <span
                        style={{
                          width: "64px",
                          height: "56px",
                          borderRadius: "14px",
                          background: "#eef0f3",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flex: "none",
                        }}
                      >
                        <img
                          src="/assets/part-radiator.svg"
                          alt=""
                          style={{ width: "80%", height: "80%", objectFit: "contain" }}
                        />
                      </span>
                    </div>{" "}
                    <div style={{ flex: "1 1 200px", display: "flex", flexDirection: "column", gap: "4px" }}>
                      <span style={{ fontWeight: "500" }}>1 item · [TOTAL]</span>
                      <span style={{ fontSize: "14px", color: "#5b6470" }}>Ready at the yard since [DATE]</span>
                    </div>{" "}
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                      <button
                        type="button"
                        className="obtn"
                        onClick={v.ox1}
                        style={{
                          height: "44px",
                          padding: "0 18px",
                          borderRadius: "999px",
                          border: "1px solid #c9ced6",
                          background: "#ffffff",
                          color: "#1b1f24",
                          font: "inherit",
                          fontWeight: "500",
                          cursor: "pointer",
                        }}
                      >
                        {v.oxl1}
                      </button>{" "}
                      <a
                        href="#"
                        style={{
                          height: "44px",
                          padding: "0 18px",
                          borderRadius: "999px",
                          background: "#2b6cc4",
                          color: "#ffffff",
                          textDecoration: "none",
                          fontWeight: "500",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "8px",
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
                        Get directions
                      </a>{" "}
                    </div>{" "}
                  </div>{" "}
                  {v.oo1 ? (
                    <>
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "16px",
                          paddingTop: "18px",
                          borderTop: "1px solid #e2e5ea",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "12px",
                            padding: "14px",
                            borderRadius: "18px",
                            background: "#fbefe2",
                            fontSize: "15px",
                          }}
                        >
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#1b1f24"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z" />
                            <circle cx="12" cy="9" r="2.5" />
                          </svg>
                          <span>
                            {"Ready at the yard, [ADDRESS]. Bring your order number "}
                            <b style={{ fontWeight: "500" }}>OL-10377</b>. Mon–Sat [HOURS].
                          </span>
                        </div>{" "}
                        <div>
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "14px",
                              padding: "10px 0",
                              borderBottom: "1px solid #e2e5ea",
                            }}
                          >
                            <span
                              style={{
                                width: "56px",
                                height: "48px",
                                borderRadius: "12px",
                                background: "#eef0f3",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                flex: "none",
                              }}
                            >
                              <img
                                src="/assets/part-radiator.svg"
                                alt=""
                                style={{ width: "80%", height: "80%", objectFit: "contain" }}
                              />
                            </span>
                            <Link
                              href="/part-details"
                              style={{ flex: "1", color: "#1b1f24", textDecoration: "none", fontWeight: "500" }}
                            >
                              Radiator with fan shroud
                            </Link>
                            <span style={{ fontWeight: "500" }}>[PRICE]</span>
                          </div>
                        </div>{" "}
                        <div
                          style={{
                            display: "flex",
                            flexWrap: "wrap",
                            justifyContent: "space-between",
                            alignItems: "center",
                            gap: "12px",
                          }}
                        >
                          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                            <a
                              href="#"
                              className="obtn"
                              style={{
                                height: "40px",
                                padding: "0 16px",
                                borderRadius: "999px",
                                border: "1px solid #e2e5ea",
                                color: "#1b1f24",
                                textDecoration: "none",
                                fontSize: "14px",
                                fontWeight: "500",
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "8px",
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
                                <path d="M6 3h9l4 4v14H6z" />
                                <path d="M14 3v5h5M9 13h7M9 17h7" />
                              </svg>
                              Invoice
                            </a>{" "}
                            <Link
                              href="/contact"
                              className="obtn"
                              style={{
                                height: "40px",
                                padding: "0 16px",
                                borderRadius: "999px",
                                border: "1px solid #e2e5ea",
                                color: "#1b1f24",
                                textDecoration: "none",
                                fontSize: "14px",
                                fontWeight: "500",
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "8px",
                              }}
                            >
                              <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="#3fa34d"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                              >
                                <path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z" />
                              </svg>
                              Help with this order
                            </Link>{" "}
                          </div>{" "}
                          <span style={{ fontSize: "16px" }}>
                            <span style={{ color: "#5b6470" }}>Total</span> <b style={{ fontWeight: "700" }}>[TOTAL]</b>
                          </span>{" "}
                        </div>{" "}
                      </div>{" "}
                    </>
                  ) : null}{" "}
                </article>{" "}
              </>
            ) : null}{" "}
            {v.os2 ? (
              <>
                <article
                  style={{
                    background: "#ffffff",
                    borderRadius: "28px",
                    padding: "24px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "18px",
                  }}
                >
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
                      <span style={{ fontSize: "19px", fontWeight: "700" }}>Order #OL-10215</span>
                      <span
                        style={{
                          padding: "5px 12px",
                          borderRadius: "999px",
                          background: "#3fa34d",
                          color: "#1b1f24",
                          fontSize: "13px",
                          fontWeight: "500",
                        }}
                      >
                        Delivered
                      </span>
                    </div>{" "}
                    <span style={{ fontSize: "14px", color: "#5b6470" }}>Placed [DATE] · Nationwide delivery</span>{" "}
                  </div>{" "}
                  <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px" }}>
                    <div style={{ display: "flex", gap: "8px" }}>
                      <span
                        style={{
                          width: "64px",
                          height: "56px",
                          borderRadius: "14px",
                          background: "#eef0f3",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flex: "none",
                        }}
                      >
                        <img
                          src="/assets/part-wheel.svg"
                          alt=""
                          style={{ width: "80%", height: "80%", objectFit: "contain" }}
                        />
                      </span>
                      <span
                        style={{
                          width: "64px",
                          height: "56px",
                          borderRadius: "14px",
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
                      </span>
                    </div>{" "}
                    <div style={{ flex: "1 1 200px", display: "flex", flexDirection: "column", gap: "4px" }}>
                      <span style={{ fontWeight: "500" }}>2 items · [TOTAL]</span>
                      <span style={{ fontSize: "14px", color: "#5b6470" }}>Delivered [DATE]</span>
                    </div>{" "}
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                      <button
                        type="button"
                        className="obtn"
                        onClick={v.ox2}
                        style={{
                          height: "44px",
                          padding: "0 18px",
                          borderRadius: "999px",
                          border: "1px solid #c9ced6",
                          background: "#ffffff",
                          color: "#1b1f24",
                          font: "inherit",
                          fontWeight: "500",
                          cursor: "pointer",
                        }}
                      >
                        {v.oxl2}
                      </button>{" "}
                      <Link
                        href="/shop"
                        style={{
                          height: "44px",
                          padding: "0 18px",
                          borderRadius: "999px",
                          background: "#2b6cc4",
                          color: "#ffffff",
                          textDecoration: "none",
                          fontWeight: "500",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "8px",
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
                          <path d="M20 12a8 8 0 1 1-2.3-5.6M20 4v4h-4" />
                        </svg>
                        Buy again
                      </Link>{" "}
                    </div>{" "}
                  </div>{" "}
                  {v.oo2 ? (
                    <>
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "16px",
                          paddingTop: "18px",
                          borderTop: "1px solid #e2e5ea",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "flex-start",
                            gap: "8px",
                            overflowX: "auto",
                            padding: "4px 2px 2px",
                          }}
                        >
                          <div
                            style={{
                              flex: "1 1 auto",
                              display: "flex",
                              alignItems: "center",
                              gap: "8px",
                              minWidth: "0",
                            }}
                          >
                            <span
                              style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}
                            >
                              <span
                                style={{
                                  width: "28px",
                                  height: "28px",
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
                                  width="14"
                                  height="14"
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
                              </span>
                              <span
                                style={{ fontSize: "12px", fontWeight: "500", color: "#1b1f24", whiteSpace: "nowrap" }}
                              >
                                Ordered
                              </span>
                            </span>
                            <span
                              style={{
                                flex: "1",
                                height: "3px",
                                borderRadius: "999px",
                                background: "#2b6cc4",
                                minWidth: "20px",
                              }}
                            />
                          </div>
                          <div
                            style={{
                              flex: "1 1 auto",
                              display: "flex",
                              alignItems: "center",
                              gap: "8px",
                              minWidth: "0",
                            }}
                          >
                            <span
                              style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}
                            >
                              <span
                                style={{
                                  width: "28px",
                                  height: "28px",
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
                                  width="14"
                                  height="14"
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
                              </span>
                              <span
                                style={{ fontSize: "12px", fontWeight: "500", color: "#1b1f24", whiteSpace: "nowrap" }}
                              >
                                Packed
                              </span>
                            </span>
                            <span
                              style={{
                                flex: "1",
                                height: "3px",
                                borderRadius: "999px",
                                background: "#2b6cc4",
                                minWidth: "20px",
                              }}
                            />
                          </div>
                          <div
                            style={{
                              flex: "1 1 auto",
                              display: "flex",
                              alignItems: "center",
                              gap: "8px",
                              minWidth: "0",
                            }}
                          >
                            <span
                              style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}
                            >
                              <span
                                style={{
                                  width: "28px",
                                  height: "28px",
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
                                  width="14"
                                  height="14"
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
                              </span>
                              <span
                                style={{ fontSize: "12px", fontWeight: "500", color: "#1b1f24", whiteSpace: "nowrap" }}
                              >
                                Shipped
                              </span>
                            </span>
                            <span
                              style={{
                                flex: "1",
                                height: "3px",
                                borderRadius: "999px",
                                background: "#2b6cc4",
                                minWidth: "20px",
                              }}
                            />
                          </div>
                          <div
                            style={{
                              flex: "1 1 auto",
                              display: "flex",
                              alignItems: "center",
                              gap: "8px",
                              minWidth: "0",
                            }}
                          >
                            <span
                              style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}
                            >
                              <span
                                style={{
                                  width: "28px",
                                  height: "28px",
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
                                  width="14"
                                  height="14"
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
                              </span>
                              <span
                                style={{ fontSize: "12px", fontWeight: "500", color: "#1b1f24", whiteSpace: "nowrap" }}
                              >
                                Out for delivery
                              </span>
                            </span>
                            <span
                              style={{
                                flex: "1",
                                height: "3px",
                                borderRadius: "999px",
                                background: "#2b6cc4",
                                minWidth: "20px",
                              }}
                            />
                          </div>
                          <div
                            style={{
                              flex: "0 1 auto",
                              display: "flex",
                              alignItems: "center",
                              gap: "8px",
                              minWidth: "0",
                            }}
                          >
                            <span
                              style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}
                            >
                              <span
                                style={{
                                  width: "28px",
                                  height: "28px",
                                  borderRadius: "999px",
                                  background: "#2b6cc4",
                                  color: "#ffffff",
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  flex: "none",
                                  boxShadow: "0 0 0 6px #dbe7f7",
                                }}
                              >
                                <svg
                                  width="14"
                                  height="14"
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
                              </span>
                              <span
                                style={{ fontSize: "12px", fontWeight: "500", color: "#1b1f24", whiteSpace: "nowrap" }}
                              >
                                Delivered
                              </span>
                            </span>
                          </div>
                        </div>{" "}
                        <div>
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "14px",
                              padding: "10px 0",
                              borderBottom: "1px solid #e2e5ea",
                            }}
                          >
                            <span
                              style={{
                                width: "56px",
                                height: "48px",
                                borderRadius: "12px",
                                background: "#eef0f3",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                flex: "none",
                              }}
                            >
                              <img
                                src="/assets/part-wheel.svg"
                                alt=""
                                style={{ width: "80%", height: "80%", objectFit: "contain" }}
                              />
                            </span>
                            <Link
                              href="/part-details"
                              style={{ flex: "1", color: "#1b1f24", textDecoration: "none", fontWeight: "500" }}
                            >
                              {'17" alloy wheels with tyres'}
                            </Link>
                            <span style={{ fontWeight: "500" }}>[PRICE]</span>
                          </div>
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "14px",
                              padding: "10px 0",
                              borderBottom: "1px solid #e2e5ea",
                            }}
                          >
                            <span
                              style={{
                                width: "56px",
                                height: "48px",
                                borderRadius: "12px",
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
                            </span>
                            <Link
                              href="/part-details"
                              style={{ flex: "1", color: "#1b1f24", textDecoration: "none", fontWeight: "500" }}
                            >
                              Steel bull bar with lights
                            </Link>
                            <span style={{ fontWeight: "500" }}>[PRICE]</span>
                          </div>
                        </div>{" "}
                        <div
                          style={{
                            display: "flex",
                            flexWrap: "wrap",
                            justifyContent: "space-between",
                            alignItems: "center",
                            gap: "12px",
                          }}
                        >
                          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                            <a
                              href="#"
                              className="obtn"
                              style={{
                                height: "40px",
                                padding: "0 16px",
                                borderRadius: "999px",
                                border: "1px solid #e2e5ea",
                                color: "#1b1f24",
                                textDecoration: "none",
                                fontSize: "14px",
                                fontWeight: "500",
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "8px",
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
                                <path d="M6 3h9l4 4v14H6z" />
                                <path d="M14 3v5h5M9 13h7M9 17h7" />
                              </svg>
                              Invoice
                            </a>{" "}
                            <Link
                              href="/contact"
                              className="obtn"
                              style={{
                                height: "40px",
                                padding: "0 16px",
                                borderRadius: "999px",
                                border: "1px solid #e2e5ea",
                                color: "#1b1f24",
                                textDecoration: "none",
                                fontSize: "14px",
                                fontWeight: "500",
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "8px",
                              }}
                            >
                              <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="#3fa34d"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                              >
                                <path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z" />
                              </svg>
                              Help with this order
                            </Link>{" "}
                          </div>{" "}
                          <span style={{ fontSize: "16px" }}>
                            <span style={{ color: "#5b6470" }}>Total</span> <b style={{ fontWeight: "700" }}>[TOTAL]</b>
                          </span>{" "}
                        </div>{" "}
                      </div>{" "}
                    </>
                  ) : null}{" "}
                </article>{" "}
              </>
            ) : null}{" "}
            {v.os3 ? (
              <>
                <article
                  style={{
                    background: "#ffffff",
                    borderRadius: "28px",
                    padding: "24px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "18px",
                  }}
                >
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
                      <span style={{ fontSize: "19px", fontWeight: "700" }}>Order #OL-10102</span>
                      <span
                        style={{
                          padding: "5px 12px",
                          borderRadius: "999px",
                          background: "#6b7480",
                          color: "#ffffff",
                          fontSize: "13px",
                          fontWeight: "500",
                        }}
                      >
                        Cancelled
                      </span>
                    </div>{" "}
                    <span style={{ fontSize: "14px", color: "#5b6470" }}>Placed [DATE] · Nationwide delivery</span>{" "}
                  </div>{" "}
                  <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px" }}>
                    <div style={{ display: "flex", gap: "8px" }}>
                      <span
                        style={{
                          width: "64px",
                          height: "56px",
                          borderRadius: "14px",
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
                      </span>
                    </div>{" "}
                    <div style={{ flex: "1 1 200px", display: "flex", flexDirection: "column", gap: "4px" }}>
                      <span style={{ fontWeight: "500" }}>1 item · [TOTAL]</span>
                      <span style={{ fontSize: "14px", color: "#5b6470" }}>Cancelled [DATE] · Refunded</span>
                    </div>{" "}
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                      <button
                        type="button"
                        className="obtn"
                        onClick={v.ox3}
                        style={{
                          height: "44px",
                          padding: "0 18px",
                          borderRadius: "999px",
                          border: "1px solid #c9ced6",
                          background: "#ffffff",
                          color: "#1b1f24",
                          font: "inherit",
                          fontWeight: "500",
                          cursor: "pointer",
                        }}
                      >
                        {v.oxl3}
                      </button>{" "}
                      <Link
                        href="/shop"
                        style={{
                          height: "44px",
                          padding: "0 18px",
                          borderRadius: "999px",
                          background: "#2b6cc4",
                          color: "#ffffff",
                          textDecoration: "none",
                          fontWeight: "500",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "8px",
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
                          <path d="M20 12a8 8 0 1 1-2.3-5.6M20 4v4h-4" />
                        </svg>
                        Buy again
                      </Link>{" "}
                    </div>{" "}
                  </div>{" "}
                  {v.oo3 ? (
                    <>
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "16px",
                          paddingTop: "18px",
                          borderTop: "1px solid #e2e5ea",
                        }}
                      >
                        <div
                          style={{
                            padding: "14px",
                            borderRadius: "18px",
                            background: "#f1f3f6",
                            fontSize: "15px",
                            color: "#3a3f47",
                          }}
                        >
                          This order was cancelled and refunded to your original payment method.
                        </div>{" "}
                        <div>
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "14px",
                              padding: "10px 0",
                              borderBottom: "1px solid #e2e5ea",
                            }}
                          >
                            <span
                              style={{
                                width: "56px",
                                height: "48px",
                                borderRadius: "12px",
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
                            </span>
                            <Link
                              href="/part-details"
                              style={{ flex: "1", color: "#1b1f24", textDecoration: "none", fontWeight: "500" }}
                            >
                              Tail light, right side
                            </Link>
                            <span style={{ fontWeight: "500" }}>[PRICE]</span>
                          </div>
                        </div>{" "}
                        <div
                          style={{
                            display: "flex",
                            flexWrap: "wrap",
                            justifyContent: "space-between",
                            alignItems: "center",
                            gap: "12px",
                          }}
                        >
                          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                            <a
                              href="#"
                              className="obtn"
                              style={{
                                height: "40px",
                                padding: "0 16px",
                                borderRadius: "999px",
                                border: "1px solid #e2e5ea",
                                color: "#1b1f24",
                                textDecoration: "none",
                                fontSize: "14px",
                                fontWeight: "500",
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "8px",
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
                                <path d="M6 3h9l4 4v14H6z" />
                                <path d="M14 3v5h5M9 13h7M9 17h7" />
                              </svg>
                              Invoice
                            </a>{" "}
                            <Link
                              href="/contact"
                              className="obtn"
                              style={{
                                height: "40px",
                                padding: "0 16px",
                                borderRadius: "999px",
                                border: "1px solid #e2e5ea",
                                color: "#1b1f24",
                                textDecoration: "none",
                                fontSize: "14px",
                                fontWeight: "500",
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "8px",
                              }}
                            >
                              <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="#3fa34d"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                              >
                                <path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z" />
                              </svg>
                              Help with this order
                            </Link>{" "}
                          </div>{" "}
                          <span style={{ fontSize: "16px" }}>
                            <span style={{ color: "#5b6470" }}>Total</span> <b style={{ fontWeight: "700" }}>[TOTAL]</b>
                          </span>{" "}
                        </div>{" "}
                      </div>{" "}
                    </>
                  ) : null}{" "}
                </article>{" "}
              </>
            ) : null}{" "}
            {v.oEmpty ? (
              <>
                <div
                  style={{
                    background: "#ffffff",
                    borderRadius: "28px",
                    padding: "56px 24px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "12px",
                    textAlign: "center",
                  }}
                >
                  <span
                    style={{
                      width: "72px",
                      height: "72px",
                      borderRadius: "999px",
                      background: "#f1f3f6",
                      color: "#5b6470",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <svg
                      width="30"
                      height="30"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M3 7l9-4 9 4v10l-9 4-9-4z" />
                      <path d="M3 7l9 4 9-4M12 11v10" />
                    </svg>
                  </span>{" "}
                  <h3 style={{ margin: "0", fontSize: "21px", fontWeight: "700" }}>No orders here</h3>{" "}
                  <Link
                    href="/shop"
                    style={{
                      height: "48px",
                      padding: "0 22px",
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
                </div>{" "}
              </>
            ) : null}{" "}
          </div>{" "}
        </section>{" "}
        <SiteFooter />
      </div>{" "}
    </>
  );
}
