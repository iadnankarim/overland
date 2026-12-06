"use client";
// Generated from overland4x4-prototype/fitting.html — same markup, styles and behaviour as the prototype.
import Link from "next/link";
import SiteFooter from "@/components/layout/SiteFooter";
import { DCLogic, useDC } from "@/proto/runtime";

class FittingLogic extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { faq: 0 };
  }
  renderVals() {
    const st = this.state || {};
    const f = st.faq ?? 0;
    const v = {};
    for (let k = 0; k < 4; k++) {
      const on = f === k;
      v["fq" + k] = () => this.setState({ faq: on ? -1 : k });
      v["fqo" + k] = on;
      v["fqe" + k] = on ? "true" : "false";
      v["fqb" + k] = on ? "#ffffff" : "transparent";
      v["fqr" + k] = on ? "45deg" : "0deg";
    }
    return { ...v, cart: "0" };
  }
}

export default function FittingView() {
  const v = useDC(FittingLogic);
  return (
    <>
      <div style={{ width: "100%", background: "#f1f3f6" }}>
        <section aria-label="Fitting" style={{ padding: "16px 16px 0" }}>
          <div
            className="page-hero"
            style={{
              position: "relative",
              borderRadius: "32px",
              overflow: "hidden",
              background: "#0f1216",
              paddingBottom: "170px",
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
                objectPosition: "70% 60%",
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
                <Link href="/categories" className="navlink">
                  Categories
                </Link>{" "}
                <Link
                  href="/fitting"
                  className="navlink"
                  aria-current="page"
                >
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
              className="glass hero-corner"
              style={{
                color: "#ffffff",
                borderRadius: "28px",
                padding: "22px",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  fontSize: "14px",
                  color: "rgba(255,255,255,0.8)",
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
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>
                Workshop open
              </span>{" "}
              <span style={{ fontSize: "20px", fontWeight: "500" }}>Mon–Sat · [HOURS]</span>{" "}
              <span style={{ fontSize: "15px", color: "rgba(255,255,255,0.7)" }}>
                Walk in. No appointment needed.
              </span>{" "}
            </div>{" "}
            <div
              style={{
                position: "relative",
                zIndex: "2",
                maxWidth: "var(--hero-max)",
                margin: "0 auto",
                padding: "40px 32px 0",
                display: "flex",
                flexWrap: "wrap",
                alignItems: "flex-end",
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
                  <span style={{ color: "#ffffff" }}>Fitting</span>
                </nav>{" "}
                <span
                  className="glass"
                  style={{
                    alignSelf: "flex-start",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "8px 16px",
                    borderRadius: "999px",
                    fontSize: "14px",
                  }}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#9fc3ef"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M15 4a5 5 0 0 0-4.6 7L3 18.4 5.6 21l7.4-7.4A5 5 0 0 0 20 9l-3 3-3-1-1-3z" />
                  </svg>
                  On-site workshop
                </span>{" "}
                <h1
                  style={{
                    margin: "0",
                    fontSize: "clamp(44px, 5.4vw, 80px)",
                    lineHeight: "1",
                    fontWeight: "700",
                    letterSpacing: "-2px",
                  }}
                >
                  Fitted at our yard.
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
                  Buy the part from us, bring your 4x4 to the yard, and our workshop fits it. No booking needed.
                </p>{" "}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "6px" }}>
                  <Link
                    href="/shop"
                    style={{
                      height: "56px",
                      padding: "0 26px",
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
                  <a
                    href="#visit"
                    className="glass"
                    style={{
                      height: "56px",
                      padding: "0 26px",
                      borderRadius: "999px",
                      color: "#ffffff",
                      textDecoration: "none",
                      fontWeight: "500",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "8px",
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
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z" />
                      <circle cx="12" cy="9" r="2.5" />
                    </svg>
                    Find the yard
                  </a>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </section>{" "}
        <section className="fit-steps" aria-labelledby="fit-steps-title">
          <div className="fit-panel">
            <div className="fit-head">
              <h2 id="fit-steps-title">How fitting works</h2>
              <span>3 simple steps, all at the yard</span>
            </div>
            <ol className="steps-list">
              {[
                {
                  n: "01",
                  title: "Buy your part",
                  icon: (
                    <>
                      <circle cx="9" cy="20" r="1.5" />
                      <circle cx="18" cy="20" r="1.5" />
                      <path d="M2 3h3l2.5 12h12L22 7H6.2" />
                    </>
                  ),
                },
                {
                  n: "02",
                  title: "Bring your 4x4",
                  icon: (
                    <>
                      <path d="M3 15l2-6h14l2 6v3H3z" />
                      <circle cx="7" cy="18" r="2" />
                      <circle cx="17" cy="18" r="2" />
                    </>
                  ),
                },
                {
                  n: "03",
                  title: "We fit it on site",
                  icon: <path d="M15 4a5 5 0 0 0-4.6 7L3 18.4 5.6 21l7.4-7.4A5 5 0 0 0 20 9l-3 3-3-1-1-3z" />,
                },
              ].map((step) => (
                <li key={step.n} className="step">
                  <div className="step-top">
                    <span className="step-icon">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        {step.icon}
                      </svg>
                    </span>
                  </div>
                  <h3 className="step-title">{step.title}</h3>
                </li>
              ))}
            </ol>
          </div>
        </section>{" "}
        <section style={{ maxWidth: "var(--page-max)", margin: "0 auto", padding: "96px 24px 0" }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: "16px",
              marginBottom: "28px",
            }}
          >
            <div>
              <span
                style={{
                  fontSize: "14px",
                  fontWeight: "500",
                  letterSpacing: "1.5px",
                  textTransform: "uppercase",
                  color: "#2b6cc4",
                }}
              >
                What we fit
              </span>{" "}
              <h2
                style={{
                  margin: "8px 0 0",
                  fontSize: "clamp(30px, 3.4vw, 46px)",
                  fontWeight: "700",
                  letterSpacing: "-1px",
                  lineHeight: "1.1",
                }}
              >
                Parts our workshop fits
              </h2>
            </div>{" "}
            <span style={{ fontSize: "15px", color: "#5b6470", maxWidth: "380px" }}>
              Not sure about your part? Ask us on WhatsApp before you buy.
            </span>{" "}
          </div>{" "}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: "16px" }}>
            <Link
              href="/categories/lights"
              className="ftile"
              style={{
                background: "#ffffff",
                borderRadius: "24px",
                padding: "12px",
                textDecoration: "none",
                color: "#1b1f24",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              <span
                style={{
                  height: "130px",
                  borderRadius: "18px",
                  background: "#e8eef8",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <img
                  src="/assets/part-headlight.svg"
                  alt=""
                  style={{ width: "68%", height: "74%", objectFit: "contain" }}
                />
              </span>
              <span style={{ padding: "0 6px 6px", fontSize: "16px", fontWeight: "500" }}>Lights</span>
            </Link>{" "}
            <Link
              href="/categories/lights"
              className="ftile"
              style={{
                background: "#ffffff",
                borderRadius: "24px",
                padding: "12px",
                textDecoration: "none",
                color: "#1b1f24",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              <span
                style={{
                  height: "130px",
                  borderRadius: "18px",
                  background: "#eef0f3",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <img
                  src="/assets/part-bullbar.svg"
                  alt=""
                  style={{ width: "68%", height: "74%", objectFit: "contain" }}
                />
              </span>
              <span style={{ padding: "0 6px 6px", fontSize: "16px", fontWeight: "500" }}>{"Bull bars & body"}</span>
            </Link>{" "}
            <Link
              href="/categories/lights"
              className="ftile"
              style={{
                background: "#ffffff",
                borderRadius: "24px",
                padding: "12px",
                textDecoration: "none",
                color: "#1b1f24",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              <span
                style={{
                  height: "130px",
                  borderRadius: "18px",
                  background: "#e8eef8",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <img
                  src="/assets/part-mirror.svg"
                  alt=""
                  style={{ width: "68%", height: "74%", objectFit: "contain" }}
                />
              </span>
              <span style={{ padding: "0 6px 6px", fontSize: "16px", fontWeight: "500" }}>Mirrors</span>
            </Link>{" "}
            <Link
              href="/categories/lights"
              className="ftile"
              style={{
                background: "#ffffff",
                borderRadius: "24px",
                padding: "12px",
                textDecoration: "none",
                color: "#1b1f24",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              <span
                style={{
                  height: "130px",
                  borderRadius: "18px",
                  background: "#fbefe2",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <img
                  src="/assets/part-suspension.svg"
                  alt=""
                  style={{ width: "68%", height: "74%", objectFit: "contain" }}
                />
              </span>
              <span style={{ padding: "0 6px 6px", fontSize: "16px", fontWeight: "500" }}>Suspension</span>
            </Link>{" "}
            <Link
              href="/categories/lights"
              className="ftile"
              style={{
                background: "#ffffff",
                borderRadius: "24px",
                padding: "12px",
                textDecoration: "none",
                color: "#1b1f24",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              <span
                style={{
                  height: "130px",
                  borderRadius: "18px",
                  background: "#eef0f3",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <img
                  src="/assets/part-wheel.svg"
                  alt=""
                  style={{ width: "68%", height: "74%", objectFit: "contain" }}
                />
              </span>
              <span style={{ padding: "0 6px 6px", fontSize: "16px", fontWeight: "500" }}>{"Wheels & tyres"}</span>
            </Link>{" "}
            <Link
              href="/categories/lights"
              className="ftile"
              style={{
                background: "#ffffff",
                borderRadius: "24px",
                padding: "12px",
                textDecoration: "none",
                color: "#1b1f24",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              <span
                style={{
                  height: "130px",
                  borderRadius: "18px",
                  background: "#eef0f3",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <img
                  src="/assets/part-radiator.svg"
                  alt=""
                  style={{ width: "68%", height: "74%", objectFit: "contain" }}
                />
              </span>
              <span style={{ padding: "0 6px 6px", fontSize: "16px", fontWeight: "500" }}>Radiators</span>
            </Link>
          </div>{" "}
        </section>{" "}
        <section style={{ maxWidth: "var(--page-max)", margin: "0 auto", padding: "96px 24px 0" }}>
          <h2
            style={{
              margin: "0 0 24px",
              fontSize: "clamp(30px, 3.4vw, 46px)",
              fontWeight: "700",
              letterSpacing: "-1px",
              lineHeight: "1.1",
            }}
          >
            Good to know
          </h2>{" "}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
            <div
              style={{
                flex: "1 1 260px",
                display: "flex",
                gap: "16px",
                padding: "24px",
                borderRadius: "24px",
                background: "#ffffff",
              }}
            >
              <span
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "16px",
                  background: "#fdecec",
                  color: "#c62f34",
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
                  <path d="M3 11l9-7 9 7v9h-6v-6H9v6H3z" />
                </svg>
              </span>
              <span style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={{ fontSize: "17px", fontWeight: "500" }}>Only at our yard</span>
                <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5b6470" }}>
                  We don’t offer home, roadside or mobile fitting.
                </span>
              </span>
            </div>{" "}
            <div
              style={{
                flex: "1 1 260px",
                display: "flex",
                gap: "16px",
                padding: "24px",
                borderRadius: "24px",
                background: "#ffffff",
              }}
            >
              <span
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "16px",
                  background: "#dbe7f7",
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
                  <rect x="3" y="5" width="18" height="16" rx="2" />
                  <path d="M3 10h18M8 3v4M16 3v4" />
                </svg>
              </span>
              <span style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={{ fontSize: "17px", fontWeight: "500" }}>No appointment</span>
                <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5b6470" }}>
                  Just come in during opening hours. Busy days may mean a short wait.
                </span>
              </span>
            </div>{" "}
            <div
              style={{
                flex: "1 1 260px",
                display: "flex",
                gap: "16px",
                padding: "24px",
                borderRadius: "24px",
                background: "#ffffff",
              }}
            >
              <span
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "16px",
                  background: "#fbefe2",
                  color: "#c46a14",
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
              <span style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={{ fontSize: "17px", fontWeight: "500" }}>Fitting price</span>
                <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5b6470" }}>
                  [FITTING PRICE] per part, shown at checkout when you add fitting.
                </span>
              </span>
            </div>{" "}
            <div
              style={{
                flex: "1 1 260px",
                display: "flex",
                gap: "16px",
                padding: "24px",
                borderRadius: "24px",
                background: "#ffffff",
              }}
            >
              <span
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "16px",
                  background: "#e9f5eb",
                  color: "#2f8a3b",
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
              <span style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={{ fontSize: "17px", fontWeight: "500" }}>Checked before you leave</span>
                <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5b6470" }}>
                  We test the part on your vehicle once it’s fitted.
                </span>
              </span>
            </div>
          </div>{" "}
        </section>{" "}
        <section id="visit" style={{ maxWidth: "var(--page-max)", margin: "0 auto", padding: "96px 24px 0" }}>
          <div
            style={{
              borderRadius: "32px",
              overflow: "hidden",
              background: "#0f1216",
              color: "#ffffff",
              display: "flex",
              flexWrap: "wrap",
            }}
          >
            <div style={{ flex: "3 1 480px", minHeight: "360px", position: "relative" }}>
              <img
                src="/assets/map-yard.svg"
                alt="Map showing the yard location"
                style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>{" "}
            <div style={{ flex: "2 1 360px", padding: "36px", display: "flex", flexDirection: "column", gap: "14px" }}>
              <span
                style={{
                  fontSize: "14px",
                  fontWeight: "500",
                  letterSpacing: "1.5px",
                  textTransform: "uppercase",
                  color: "#9fc3ef",
                }}
              >
                Visit the workshop
              </span>{" "}
              <h2 style={{ margin: "0", fontSize: "30px", fontWeight: "700", letterSpacing: "-1px" }}>
                OverLand4x4 yard
              </h2>{" "}
              <span
                style={{
                  display: "flex",
                  gap: "10px",
                  fontSize: "16px",
                  lineHeight: "1.5",
                  color: "rgba(255,255,255,0.85)",
                }}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#9fc3ef"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z" />
                  <circle cx="12" cy="9" r="2.5" />
                </svg>
                [ADDRESS], [CITY]
              </span>{" "}
              <div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "10px 0",
                    borderBottom: "1px solid rgba(255,255,255,0.12)",
                    fontSize: "15px",
                  }}
                >
                  <span style={{ color: "rgba(255,255,255,0.75)" }}>Monday – Friday</span>
                  <span style={{ fontWeight: "500" }}>[HOURS]</span>
                </div>{" "}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "10px 0",
                    borderBottom: "1px solid rgba(255,255,255,0.12)",
                    fontSize: "15px",
                  }}
                >
                  <span style={{ color: "rgba(255,255,255,0.75)" }}>Saturday</span>
                  <span style={{ fontWeight: "500" }}>[HOURS]</span>
                </div>{" "}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "10px 0",
                    borderBottom: "1px solid rgba(255,255,255,0.12)",
                    fontSize: "15px",
                  }}
                >
                  <span style={{ color: "rgba(255,255,255,0.75)" }}>Sunday</span>
                  <span style={{ fontWeight: "500" }}>Closed</span>
                </div>
              </div>{" "}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "8px" }}>
                <a
                  href="#"
                  style={{
                    flex: "1 1 160px",
                    height: "52px",
                    borderRadius: "999px",
                    background: "#ffffff",
                    color: "#1b1f24",
                    textDecoration: "none",
                    fontWeight: "500",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  Get directions
                </a>{" "}
                <Link
                  href="/contact"
                  style={{
                    flex: "1 1 160px",
                    height: "52px",
                    borderRadius: "999px",
                    background: "#3fa34d",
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
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z" />
                  </svg>
                  WhatsApp us
                </Link>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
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
            FAQ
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
            Fitting questions
          </h2>{" "}
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <div className="faq" style={{ borderRadius: "24px", background: v.fqb0, padding: "4px 8px" }}>
              <button
                type="button"
                onClick={v.fq0}
                aria-expanded={v.fqe0}
                style={{
                  width: "100%",
                  minHeight: "64px",
                  padding: "12px 16px",
                  border: "0",
                  background: "transparent",
                  font: "inherit",
                  fontSize: "18px",
                  fontWeight: "500",
                  color: "#1b1f24",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "16px",
                  textAlign: "left",
                  cursor: "pointer",
                }}
              >
                Do I need to book a fitting time?
                <span
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "999px",
                    background: "#f1f3f6",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flex: "none",
                    transform: `rotate(${v.fqr0 ?? ""})`,
                    transition: "transform .25s",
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
                </span>
              </button>{" "}
              {v.fqo0 ? (
                <>
                  <p
                    style={{
                      margin: "0",
                      padding: "0 16px 18px",
                      fontSize: "16px",
                      lineHeight: "1.6",
                      color: "#5b6470",
                      maxWidth: "760px",
                    }}
                  >
                    No. There are no appointments. Bring your vehicle to the yard during opening hours and we’ll fit
                    your part.
                  </p>
                </>
              ) : null}{" "}
            </div>{" "}
            <div className="faq" style={{ borderRadius: "24px", background: v.fqb1, padding: "4px 8px" }}>
              <button
                type="button"
                onClick={v.fq1}
                aria-expanded={v.fqe1}
                style={{
                  width: "100%",
                  minHeight: "64px",
                  padding: "12px 16px",
                  border: "0",
                  background: "transparent",
                  font: "inherit",
                  fontSize: "18px",
                  fontWeight: "500",
                  color: "#1b1f24",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "16px",
                  textAlign: "left",
                  cursor: "pointer",
                }}
              >
                Can you come to my home or garage?
                <span
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "999px",
                    background: "#f1f3f6",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flex: "none",
                    transform: `rotate(${v.fqr1 ?? ""})`,
                    transition: "transform .25s",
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
                </span>
              </button>{" "}
              {v.fqo1 ? (
                <>
                  <p
                    style={{
                      margin: "0",
                      padding: "0 16px 18px",
                      fontSize: "16px",
                      lineHeight: "1.6",
                      color: "#5b6470",
                      maxWidth: "760px",
                    }}
                  >
                    No. We only fit parts at our on-site workshop at the yard.
                  </p>
                </>
              ) : null}{" "}
            </div>{" "}
            <div className="faq" style={{ borderRadius: "24px", background: v.fqb2, padding: "4px 8px" }}>
              <button
                type="button"
                onClick={v.fq2}
                aria-expanded={v.fqe2}
                style={{
                  width: "100%",
                  minHeight: "64px",
                  padding: "12px 16px",
                  border: "0",
                  background: "transparent",
                  font: "inherit",
                  fontSize: "18px",
                  fontWeight: "500",
                  color: "#1b1f24",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "16px",
                  textAlign: "left",
                  cursor: "pointer",
                }}
              >
                How long does fitting take?
                <span
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "999px",
                    background: "#f1f3f6",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flex: "none",
                    transform: `rotate(${v.fqr2 ?? ""})`,
                    transition: "transform .25s",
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
                </span>
              </button>{" "}
              {v.fqo2 ? (
                <>
                  <p
                    style={{
                      margin: "0",
                      padding: "0 16px 18px",
                      fontSize: "16px",
                      lineHeight: "1.6",
                      color: "#5b6470",
                      maxWidth: "760px",
                    }}
                  >
                    Most parts take [X–Y] minutes. Bigger jobs can take longer, and we’ll tell you when you arrive.
                  </p>
                </>
              ) : null}{" "}
            </div>{" "}
            <div className="faq" style={{ borderRadius: "24px", background: v.fqb3, padding: "4px 8px" }}>
              <button
                type="button"
                onClick={v.fq3}
                aria-expanded={v.fqe3}
                style={{
                  width: "100%",
                  minHeight: "64px",
                  padding: "12px 16px",
                  border: "0",
                  background: "transparent",
                  font: "inherit",
                  fontSize: "18px",
                  fontWeight: "500",
                  color: "#1b1f24",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "16px",
                  textAlign: "left",
                  cursor: "pointer",
                }}
              >
                Can you fit a part I bought somewhere else?
                <span
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "999px",
                    background: "#f1f3f6",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flex: "none",
                    transform: `rotate(${v.fqr3 ?? ""})`,
                    transition: "transform .25s",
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
                </span>
              </button>{" "}
              {v.fqo3 ? (
                <>
                  <p
                    style={{
                      margin: "0",
                      padding: "0 16px 18px",
                      fontSize: "16px",
                      lineHeight: "1.6",
                      color: "#5b6470",
                      maxWidth: "760px",
                    }}
                  >
                    [ANSWER FROM THE OWNER]
                  </p>
                </>
              ) : null}{" "}
            </div>{" "}
          </div>{" "}
        </section>{" "}
        <SiteFooter />
      </div>{" "}
    </>
  );
}
