"use client";
// Generated from overland4x4-prototype/fitting.html — same markup, styles and behaviour as the prototype.
import Link from "next/link";
import SiteFooter from "@/components/layout/SiteFooter";
import HeaderSearch from "@/components/layout/HeaderSearch";
import FitFaq from "@/components/fitting/fit-faq";
import YardVisit from "@/components/fitting/yard-visit";
import FitPartsCarousel from "@/components/fitting/fit-parts-carousel";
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
              <span style={{ fontSize: "20px", fontWeight: "500" }}>Mon–Sat · 8am – 5pm</span>{" "}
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
        <FitPartsCarousel />{" "}
        <section className="gtk" aria-labelledby="gtk-title">
          {/* Photo from Pexels (29181492): mechanic working on a transmission in a workshop. */}
          <div className="gtk-media">
            <img src="/assets/cta/fitting-bay.jpg" alt="A mechanic working in the workshop" loading="lazy" decoding="async" />
            <div className="gtk-hours">
              <i aria-hidden="true" />
              <div>
                <strong>On-site workshop</strong>
                <span>Open Mon–Sat, 8am – 5pm</span>
              </div>
            </div>
          </div>
          <div className="gtk-content">
            <span className="gtk-eyebrow">Before you come in</span>
            <h2 id="gtk-title" className="gtk-title">
              Good to know
            </h2>
            <p className="gtk-sub">A few things to check before you bring your 4x4 to the workshop.</p>
            <ul className="gtk-list">
            {[
              {
                title: "Only at our yard",
                text: "We don’t offer home, roadside or mobile fitting.",
                icon: <path d="M4 11l8-7 8 7M6 10v10h12V10M10 20v-5h4v5" />,
              },
              {
                title: "No appointment",
                text: "Just come in during opening hours. Busy days may mean a short wait.",
                icon: (
                  <>
                    <rect x="4" y="5" width="16" height="15" rx="2" />
                    <path d="M4 10h16M9 3v4M15 3v4" />
                  </>
                ),
              },
              {
                title: "Fitting price",
                text: "[FITTING PRICE] per part, shown at checkout when you add fitting.",
                icon: (
                  <>
                    <path d="M3 12V4h8l10 10-8 8z" />
                    <circle cx="7.5" cy="8.5" r="1.2" />
                  </>
                ),
              },
              {
                title: "Checked before you leave",
                text: "We test the part on your vehicle once it’s fitted.",
                icon: (
                  <>
                    <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
                    <path d="M8.5 12l2.5 2.5 4.5-5" />
                  </>
                ),
              },
            ].map((item) => (
              <li key={item.title} className="gtk-item">
                <span className="gtk-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {item.icon}
                  </svg>
                </span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
            </ul>
            <Link href="/contact" className="gtk-btn">
              Ask us a question
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
          </div>
        </section>{" "}
        <YardVisit />{" "}
        <FitFaq />{" "}
        <SiteFooter />
      </div>{" "}
    </>
  );
}
