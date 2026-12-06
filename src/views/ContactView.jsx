"use client";
// Generated from overland4x4-prototype/contact.html — same markup, styles and behaviour as the prototype.
import Link from "next/link";
import SiteFooter from "@/components/layout/SiteFooter";
import { DCLogic, useDC } from "@/proto/runtime";

class ContactLogic extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { topic: 0, pref: 0, sent: false, faq: 0, cart: 0 };
  }
  renderVals() {
    const st = this.state || {};
    const t = st.topic || 0,
      p = st.pref || 0,
      f = st.faq ?? 0;
    const labels = ["Which part do you need?", "Your order and question", "Your fitting question", "Your message"];
    const hints = [
      "e.g. Left headlight for a 2018 Hilux, or a part number",
      "e.g. Order OL-10482: when will it arrive?",
      "e.g. Can you fit a headlight on a 2018 Hilux at the yard?",
      "How can we help?",
    ];
    const prefNames = ["WhatsApp", "phone", "email"];
    const v = {};
    for (let k = 0; k < 4; k++) {
      const on = t === k;
      v["tp" + k] = () => this.setState({ topic: k });
      v["tpbd" + k] = on ? "#2b6cc4" : "#e2e5ea";
      v["tpbg" + k] = on ? "#f3f7fd" : "#ffffff";
      v["tpib" + k] = on ? "#2b6cc4" : "#f1f3f6";
      v["tpic" + k] = on ? "#ffffff" : "#1b1f24";
    }
    for (let k = 0; k < 3; k++) {
      const on = p === k;
      v["pr" + k] = () => this.setState({ pref: k });
      v["prbd" + k] = on ? "#1b1f24" : "#c9ced6";
      v["prbg" + k] = on ? "#1b1f24" : "#ffffff";
      v["prc" + k] = on ? "#ffffff" : "#1b1f24";
    }
    for (let k = 0; k < 5; k++) {
      const on = f === k;
      v["fq" + k] = () => this.setState({ faq: on ? -1 : k });
      v["fqo" + k] = on;
      v["fqe" + k] = on ? "true" : "false";
      v["fqb" + k] = on ? "#ffffff" : "transparent";
      v["fqr" + k] = on ? "45deg" : "0deg";
    }
    return {
      ...v,
      msgLabel: labels[t],
      msgHint: hints[t],
      prefName: prefNames[p],
      sent: !!st.sent,
      notSent: !st.sent,
      send: () => this.setState({ sent: true }),
      reset: () => this.setState({ sent: false }),
      cart: String(st.cart || 0),
    };
  }
}

export default function ContactView() {
  const v = useDC(ContactLogic);
  return (
    <>
      <div style={{ width: "100%", background: "#f1f3f6" }}>
        <section aria-label="Contact" style={{ padding: "16px 16px 0" }}>
          <div
            className="page-hero"
            style={{
              position: "relative",
              borderRadius: "32px",
              overflow: "hidden",
              background: "#0f1216",
              paddingBottom: "150px",
            }}
          >
            <img
              src="/assets/hero-desert.svg"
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
                  "linear-gradient(90deg, rgba(8,10,14,0.92) 0%, rgba(8,10,14,0.6) 55%, rgba(8,10,14,0.25) 100%)",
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
                <Link
                  href="/contact"
                  className="navlink"
                  aria-current="page"
                >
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
                Opening hours
              </span>{" "}
              <span style={{ fontSize: "20px", fontWeight: "500" }}>Mon–Sat · [HOURS]</span>{" "}
              <span style={{ fontSize: "15px", color: "rgba(255,255,255,0.7)" }}>
                {"Sunday & public holidays closed"}
              </span>{" "}
              <a
                href="#"
                style={{
                  alignSelf: "flex-start",
                  marginTop: "4px",
                  height: "48px",
                  padding: "0 20px",
                  borderRadius: "999px",
                  background: "#ffffff",
                  color: "#1b1f24",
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
                  stroke="#3fa34d"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z" />
                </svg>
                WhatsApp now
              </a>{" "}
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
                  <span style={{ color: "#ffffff" }}>Contact</span>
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
                  Talk to real
                  <br />
                  4x4 people.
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
                  Need a part or have a question about fitting at our workshop? Call, WhatsApp or drop by the yard.
                </p>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </section>{" "}
        <section
          style={{ position: "relative", zIndex: "5", maxWidth: "var(--page-max)", margin: "-100px auto 0", padding: "0 24px" }}
        >
          <div
            style={{
              background: "#ffffff",
              borderRadius: "28px",
              padding: "22px 24px 24px",
              boxShadow: "0 24px 64px rgba(15,18,22,0.12)",
              display: "flex",
              flexWrap: "wrap",
              gap: "12px",
            }}
          >
            <div className="fit-head" style={{ flex: "1 1 100%", margin: "0 0 4px" }}>
              <h2>Get in touch</h2>
              <span>4 ways to reach the yard</span>
            </div>
            <a
              href="#"
              className="qcard"
              style={{
                flex: "1 1 220px",
                borderRadius: "24px",
                background: "#f7f9fb",
                padding: "16px 18px",
                textDecoration: "none",
                color: "#1b1f24",
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: "14px",
                border: "1px solid #eceff3",
              }}
            >
              <span
                style={{
                  width: "46px",
                  height: "46px",
                  flex: "none",
                  borderRadius: "16px",
                  background: "#2b6cc4",
                  color: "#ffffff",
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
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
                </svg>
              </span>{" "}
              <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                <span style={{ fontSize: "14px", color: "#5b6470" }}>Call us</span>
                <span style={{ fontSize: "17px", fontWeight: "700" }}>[PHONE]</span>
              </span>{" "}
            </a>{" "}
            <a
              href="#"
              className="qcard"
              style={{
                flex: "1 1 220px",
                borderRadius: "24px",
                background: "#f7f9fb",
                padding: "16px 18px",
                textDecoration: "none",
                color: "#1b1f24",
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: "14px",
                border: "1px solid #eceff3",
              }}
            >
              <span
                style={{
                  width: "46px",
                  height: "46px",
                  flex: "none",
                  borderRadius: "16px",
                  background: "#3fa34d",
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
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z" />
                </svg>
              </span>{" "}
              <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                <span style={{ fontSize: "14px", color: "#5b6470" }}>WhatsApp</span>
                <span style={{ fontSize: "17px", fontWeight: "700" }}>Chat with us</span>
              </span>{" "}
            </a>{" "}
            <a
              href="#"
              className="qcard"
              style={{
                flex: "1 1 220px",
                borderRadius: "24px",
                background: "#f7f9fb",
                padding: "16px 18px",
                textDecoration: "none",
                color: "#1b1f24",
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: "14px",
                border: "1px solid #eceff3",
              }}
            >
              <span
                style={{
                  width: "46px",
                  height: "46px",
                  flex: "none",
                  borderRadius: "16px",
                  background: "#dbe7f7",
                  color: "#2360b8",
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
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="5" width="18" height="14" rx="3" />
                  <path d="M4 7l8 6 8-6" />
                </svg>
              </span>{" "}
              <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                <span style={{ fontSize: "14px", color: "#5b6470" }}>Email</span>
                <span style={{ fontSize: "17px", fontWeight: "700" }}>[EMAIL]</span>
              </span>{" "}
            </a>{" "}
            <a
              href="#"
              className="qcard"
              style={{
                flex: "1 1 220px",
                borderRadius: "24px",
                background: "#f7f9fb",
                padding: "16px 18px",
                textDecoration: "none",
                color: "#1b1f24",
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: "14px",
                border: "1px solid #eceff3",
              }}
            >
              <span
                style={{
                  width: "46px",
                  height: "46px",
                  flex: "none",
                  borderRadius: "16px",
                  background: "#0f1216",
                  color: "#ffffff",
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
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z" />
                  <circle cx="12" cy="9" r="2.5" />
                </svg>
              </span>{" "}
              <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                <span style={{ fontSize: "14px", color: "#5b6470" }}>Visit the yard</span>
                <span style={{ fontSize: "17px", fontWeight: "700" }}>[ADDRESS]</span>
              </span>{" "}
            </a>{" "}
          </div>{" "}
        </section>{" "}
        <section
          style={{
            maxWidth: "var(--page-max)",
            margin: "0 auto",
            padding: "56px 24px 0",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-start",
            gap: "24px",
          }}
        >
          <div
            style={{ flex: "3 1 560px", minWidth: "0", background: "#ffffff", borderRadius: "32px", padding: "36px" }}
          >
            {v.notSent ? (
              <>
                <form style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
                  <div>
                    <h2 style={{ margin: "0", fontSize: "32px", fontWeight: "700", letterSpacing: "-1px" }}>
                      Send us a message
                    </h2>{" "}
                    <p style={{ margin: "8px 0 0", fontSize: "16px", color: "#5b6470" }}>
                      Tell us what you need. Photos help us find the right part faster.
                    </p>{" "}
                  </div>{" "}
                  <fieldset style={{ border: "0", margin: "0", padding: "0" }}>
                    <legend
                      style={{
                        fontSize: "14px",
                        fontWeight: "500",
                        color: "#5b6470",
                        marginBottom: "10px",
                        padding: "0",
                      }}
                    >
                      What can we help with?
                    </legend>{" "}
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                      <button
                        type="button"
                        onClick={v.tp0}
                        style={{
                          flex: "1 1 150px",
                          padding: "14px",
                          borderRadius: "20px",
                          border: `2px solid ${v.tpbd0 ?? ""}`,
                          background: v.tpbg0,
                          color: "#1b1f24",
                          font: "inherit",
                          fontSize: "15px",
                          fontWeight: "500",
                          display: "flex",
                          alignItems: "center",
                          gap: "10px",
                          cursor: "pointer",
                          transition: "border-color .2s, background .2s",
                        }}
                      >
                        <span
                          style={{
                            width: "36px",
                            height: "36px",
                            borderRadius: "12px",
                            background: v.tpib0,
                            color: v.tpic0,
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
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <circle cx="11" cy="11" r="7" />
                            <path d="M20 20l-4-4" />
                          </svg>
                        </span>
                        Find a part
                      </button>{" "}
                      <button
                        type="button"
                        onClick={v.tp1}
                        style={{
                          flex: "1 1 150px",
                          padding: "14px",
                          borderRadius: "20px",
                          border: `2px solid ${v.tpbd1 ?? ""}`,
                          background: v.tpbg1,
                          color: "#1b1f24",
                          font: "inherit",
                          fontSize: "15px",
                          fontWeight: "500",
                          display: "flex",
                          alignItems: "center",
                          gap: "10px",
                          cursor: "pointer",
                          transition: "border-color .2s, background .2s",
                        }}
                      >
                        <span
                          style={{
                            width: "36px",
                            height: "36px",
                            borderRadius: "12px",
                            background: v.tpib1,
                            color: v.tpic1,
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
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M3 6h11v10H3zM14 10h4l3 3v3h-7" />
                            <circle cx="7" cy="18" r="2" />
                            <circle cx="17" cy="18" r="2" />
                          </svg>
                        </span>
                        {"Order & delivery"}
                      </button>{" "}
                      <button
                        type="button"
                        onClick={v.tp2}
                        style={{
                          flex: "1 1 150px",
                          padding: "14px",
                          borderRadius: "20px",
                          border: `2px solid ${v.tpbd2 ?? ""}`,
                          background: v.tpbg2,
                          color: "#1b1f24",
                          font: "inherit",
                          fontSize: "15px",
                          fontWeight: "500",
                          display: "flex",
                          alignItems: "center",
                          gap: "10px",
                          cursor: "pointer",
                          transition: "border-color .2s, background .2s",
                        }}
                      >
                        <span
                          style={{
                            width: "36px",
                            height: "36px",
                            borderRadius: "12px",
                            background: v.tpib2,
                            color: v.tpic2,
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
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M15 4a5 5 0 0 0-4.6 7L3 18.4 5.6 21l7.4-7.4A5 5 0 0 0 20 9l-3 3-3-1-1-3z" />
                          </svg>
                        </span>
                        Fitting question
                      </button>{" "}
                      <button
                        type="button"
                        onClick={v.tp3}
                        style={{
                          flex: "1 1 150px",
                          padding: "14px",
                          borderRadius: "20px",
                          border: `2px solid ${v.tpbd3 ?? ""}`,
                          background: v.tpbg3,
                          color: "#1b1f24",
                          font: "inherit",
                          fontSize: "15px",
                          fontWeight: "500",
                          display: "flex",
                          alignItems: "center",
                          gap: "10px",
                          cursor: "pointer",
                          transition: "border-color .2s, background .2s",
                        }}
                      >
                        <span
                          style={{
                            width: "36px",
                            height: "36px",
                            borderRadius: "12px",
                            background: v.tpib3,
                            color: v.tpic3,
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
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M4 5h16v11H8l-4 4z" />
                          </svg>
                        </span>
                        Something else
                      </button>
                    </div>
                  </fieldset>{" "}
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                      gap: "12px",
                    }}
                  >
                    <label className="field">
                      Your name
                      <input type="text" autoComplete="name" />
                    </label>{" "}
                    <label className="field">
                      Phone / WhatsApp
                      <input type="tel" autoComplete="tel" />
                    </label>{" "}
                    <label className="field">
                      Email (optional)
                      <input type="email" autoComplete="email" />
                    </label>{" "}
                    <label className="field">
                      Vehicle
                      <input type="text" placeholder="e.g. 2018 Toyota Hilux SR5" />
                    </label>{" "}
                  </div>{" "}
                  <label className="field">
                    {v.msgLabel}
                    <textarea rows="4" placeholder={v.msgHint} />
                  </label>{" "}
                  <label
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "16px",
                      padding: "18px",
                      borderRadius: "20px",
                      border: "2px dashed #c9ced6",
                      cursor: "pointer",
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
                        <path d="M12 16V4M7 9l5-5 5 5M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" />
                      </svg>
                    </span>{" "}
                    <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                      <span style={{ fontWeight: "500" }}>Add photos</span>
                      <span style={{ fontSize: "14px", color: "#5b6470" }}>
                        Part, part number or vehicle · JPG or PNG
                      </span>
                    </span>{" "}
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      style={{ position: "absolute", left: "-9999px" }}
                    />{" "}
                  </label>{" "}
                  <fieldset style={{ border: "0", margin: "0", padding: "0" }}>
                    <legend
                      style={{
                        fontSize: "14px",
                        fontWeight: "500",
                        color: "#5b6470",
                        marginBottom: "10px",
                        padding: "0",
                      }}
                    >
                      How should we reply?
                    </legend>{" "}
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                      <button
                        type="button"
                        onClick={v.pr0}
                        style={{
                          height: "44px",
                          padding: "0 18px",
                          borderRadius: "999px",
                          border: `1px solid ${v.prbd0 ?? ""}`,
                          background: v.prbg0,
                          color: v.prc0,
                          font: "inherit",
                          fontSize: "15px",
                          fontWeight: "500",
                          cursor: "pointer",
                        }}
                      >
                        WhatsApp
                      </button>{" "}
                      <button
                        type="button"
                        onClick={v.pr1}
                        style={{
                          height: "44px",
                          padding: "0 18px",
                          borderRadius: "999px",
                          border: `1px solid ${v.prbd1 ?? ""}`,
                          background: v.prbg1,
                          color: v.prc1,
                          font: "inherit",
                          fontSize: "15px",
                          fontWeight: "500",
                          cursor: "pointer",
                        }}
                      >
                        Phone call
                      </button>{" "}
                      <button
                        type="button"
                        onClick={v.pr2}
                        style={{
                          height: "44px",
                          padding: "0 18px",
                          borderRadius: "999px",
                          border: `1px solid ${v.prbd2 ?? ""}`,
                          background: v.prbg2,
                          color: v.prc2,
                          font: "inherit",
                          fontSize: "15px",
                          fontWeight: "500",
                          cursor: "pointer",
                        }}
                      >
                        Email
                      </button>
                    </div>
                  </fieldset>{" "}
                  <button
                    type="button"
                    onClick={v.send}
                    style={{
                      alignSelf: "flex-start",
                      height: "60px",
                      padding: "0 32px",
                      borderRadius: "999px",
                      border: "0",
                      background: "#2b6cc4",
                      color: "#ffffff",
                      font: "inherit",
                      fontSize: "17px",
                      fontWeight: "500",
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      cursor: "pointer",
                    }}
                  >
                    Send message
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
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </button>{" "}
                </form>{" "}
              </>
            ) : null}{" "}
            {v.sent ? (
              <>
                <div
                  style={{
                    minHeight: "520px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "16px",
                    textAlign: "center",
                  }}
                >
                  <span
                    style={{
                      width: "88px",
                      height: "88px",
                      borderRadius: "999px",
                      background: "#e9f5eb",
                      color: "#3fa34d",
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
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                  </span>{" "}
                  <h2 style={{ margin: "0", fontSize: "32px", fontWeight: "700", letterSpacing: "-1px" }}>
                    Message sent
                  </h2>{" "}
                  <p
                    style={{ margin: "0", fontSize: "17px", lineHeight: "1.55", color: "#5b6470", maxWidth: "420px" }}
                  >{`Thanks! We’ll get back to you by ${v.prefName ?? ""} within [X] hours during opening times.`}</p>{" "}
                  <button
                    type="button"
                    onClick={v.reset}
                    style={{
                      marginTop: "8px",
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
                    Send another message
                  </button>{" "}
                </div>{" "}
              </>
            ) : null}{" "}
          </div>{" "}
          <aside style={{ flex: "2 1 340px", minWidth: "0", display: "flex", flexDirection: "column", gap: "24px" }}>
            <div style={{ background: "#ffffff", borderRadius: "32px", overflow: "hidden" }}>
              <div style={{ position: "relative", height: "240px" }}>
                <img
                  src="/assets/map-yard.svg"
                  alt="Map showing the yard location"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>{" "}
              <div style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <h3 style={{ margin: "0", fontSize: "21px", fontWeight: "700" }}>OverLand4x4 yard</h3>{" "}
                <span style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#3a3f47" }}>
                  <svg
                    width="20"
                    height="20"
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
                  [ADDRESS], [CITY]
                </span>{" "}
                <div style={{ display: "flex", gap: "10px", marginTop: "4px" }}>
                  <a
                    href="#"
                    style={{
                      flex: "1",
                      height: "48px",
                      borderRadius: "999px",
                      background: "#1b1f24",
                      color: "#ffffff",
                      textDecoration: "none",
                      fontWeight: "500",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    Get directions
                  </a>{" "}
                  <a
                    href="#"
                    style={{
                      flex: "1",
                      height: "48px",
                      borderRadius: "999px",
                      border: "1px solid #c9ced6",
                      color: "#1b1f24",
                      textDecoration: "none",
                      fontWeight: "500",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    Call [PHONE]
                  </a>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
            <div style={{ background: "#ffffff", borderRadius: "32px", padding: "24px 28px" }}>
              <h3 style={{ margin: "0 0 6px", fontSize: "21px", fontWeight: "700" }}>Opening hours</h3>{" "}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "12px 0",
                  borderBottom: "1px solid #e2e5ea",
                  fontSize: "15px",
                }}
              >
                <span style={{ color: "#3a3f47" }}>Monday</span>
                <span style={{ fontWeight: "500", color: "#1b1f24" }}>[HOURS]</span>
              </div>{" "}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "12px 0",
                  borderBottom: "1px solid #e2e5ea",
                  fontSize: "15px",
                }}
              >
                <span style={{ color: "#3a3f47" }}>Tuesday</span>
                <span style={{ fontWeight: "500", color: "#1b1f24" }}>[HOURS]</span>
              </div>{" "}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "12px 0",
                  borderBottom: "1px solid #e2e5ea",
                  fontSize: "15px",
                }}
              >
                <span style={{ color: "#3a3f47" }}>Wednesday</span>
                <span style={{ fontWeight: "500", color: "#1b1f24" }}>[HOURS]</span>
              </div>{" "}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "12px 0",
                  borderBottom: "1px solid #e2e5ea",
                  fontSize: "15px",
                }}
              >
                <span style={{ color: "#3a3f47" }}>Thursday</span>
                <span style={{ fontWeight: "500", color: "#1b1f24" }}>[HOURS]</span>
              </div>{" "}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "12px 0",
                  borderBottom: "1px solid #e2e5ea",
                  fontSize: "15px",
                }}
              >
                <span style={{ color: "#3a3f47" }}>Friday</span>
                <span style={{ fontWeight: "500", color: "#1b1f24" }}>[HOURS]</span>
              </div>{" "}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "12px 0",
                  borderBottom: "1px solid #e2e5ea",
                  fontSize: "15px",
                }}
              >
                <span style={{ color: "#3a3f47" }}>Saturday</span>
                <span style={{ fontWeight: "500", color: "#1b1f24" }}>[HOURS]</span>
              </div>{" "}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "12px 0",
                  borderBottom: "1px solid #e2e5ea",
                  fontSize: "15px",
                }}
              >
                <span style={{ color: "#3a3f47" }}>Sunday</span>
                <span style={{ fontWeight: "500", color: "#5b6470" }}>Closed</span>
              </div>{" "}
              <p style={{ margin: "14px 0 0", fontSize: "14px", color: "#5b6470" }}>Closed on public holidays.</p>{" "}
            </div>{" "}
          </aside>{" "}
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
            Quick answers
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
                Do you deliver nationwide?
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
                    Yes. Parts are packed and shipped across the country in [X–Y] working days, and you get tracking by
                    SMS and WhatsApp. You can also collect from the yard.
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
                How do I know a part fits my 4x4?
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
                    Pick your vehicle on the shop and look for the green “Fits your vehicle” tag. If you are unsure,
                    WhatsApp us your VIN or a photo of the old part and we’ll confirm.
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
                Can I return a part?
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
                    Every checked part has a [X]-day warranty. If it doesn’t fit your vehicle, return it within [X]
                    days.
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
                Can you fit parts at my home or garage?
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
                    No. We only fit parts at our on-site workshop at the yard. Bring your vehicle in during opening
                    hours.
                  </p>
                </>
              ) : null}{" "}
            </div>{" "}
            <div className="faq" style={{ borderRadius: "24px", background: v.fqb4, padding: "4px 8px" }}>
              <button
                type="button"
                onClick={v.fq4}
                aria-expanded={v.fqe4}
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
                Can you fit the part for me?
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
                    transform: `rotate(${v.fqr4 ?? ""})`,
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
              {v.fqo4 ? (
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
                    Yes, at our on-site workshop. Add fitting at checkout, then bring your vehicle to the yard during
                    opening hours.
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
