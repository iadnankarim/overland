"use client";
// Generated from overland4x4-prototype/contact.html — same markup, styles and behaviour as the prototype.
import Link from "next/link";
import SiteLogo from "@/components/layout/SiteLogo";
import SiteFooter from "@/components/layout/SiteFooter";
import HeaderSearch from "@/components/layout/HeaderSearch";
import Faq from "@/components/layout/Faq";
import ContactForm from "@/components/contact/contact-form";
import YardVisit from "@/components/fitting/yard-visit";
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
              src="/assets/pages/contact.jpg"
              alt=""
              style={{
                position: "absolute",
                inset: "0",
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "60% 50%",
                opacity: "1",
              }}
            />{" "}
            <div
              style={{
                position: "absolute",
                inset: "0",
                background:
                  "linear-gradient(180deg, rgba(8,10,14,0.6) 0%, rgba(8,10,14,0) 30%), linear-gradient(90deg, rgba(8,10,14,0.92) 0%, rgba(8,10,14,0.6) 55%, rgba(8,10,14,0.25) 100%)",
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
              <SiteLogo />{" "}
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
                Opening hours
              </span>{" "}
              <span style={{ fontSize: "20px", fontWeight: "500" }}>Mon–Sat · 8am – 5pm</span>{" "}
              <span style={{ fontSize: "15px", color: "rgba(255,255,255,0.7)" }}>
                {"Sunday & public holidays closed"}
              </span>{" "}
              <a
                href="#message"
                style={{
                  alignSelf: "flex-start",
                  height: "44px",
                  padding: "0 20px",
                  borderRadius: "999px",
                  background: "#ffffff",
                  color: "#1b1f24",
                  textDecoration: "none",
                  fontWeight: "500",
                  display: "inline-flex",
                  alignItems: "center",
                }}
              >
                Send a message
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
                  Need a recycled part for your Ranger or Hilux, or have a question about fitting? Call, send a message or drop by the yard.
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
              <span>3 ways to reach the yard</span>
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
                <span style={{ fontSize: "17px", fontWeight: "700" }}>(07) 5550 4000</span>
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
                <span style={{ fontSize: "17px", fontWeight: "700" }}>sales@overland4x4.example</span>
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
                <span style={{ fontSize: "17px", fontWeight: "700" }}>12 Sample Street</span>
              </span>{" "}
            </a>{" "}
          </div>{" "}
        </section>{" "}
        <ContactForm />
        <YardVisit />
        <Faq
          title="Quick answers"
          sub="The things people ask us most."
          buttonLabel="Send us a message"
          buttonHref="#message"
          items={[
            {
              q: "What are recycled parts?",
              a: "Recycled (quality used) parts are original parts taken from 4x4s we’ve dismantled at our yard. We check each one, photograph it, and sell it for less than a new part. Ford Ranger and Toyota Hilux are our specialty.",
            },
            {
              q: "Do you deliver nationwide?",
              a: "Yes. Parts are packed and shipped across the country, and you get tracking by SMS. Delivery time depends on where you are. You can also collect from the yard.",
            },
            {
              q: "How do I know a part fits my 4x4?",
              a: "Pick your vehicle on the shop and look for the green “Fits your vehicle” tag. If you are unsure, send us your VIN or a photo of the old part and we’ll confirm.",
            },
            {
              q: "Can I return a part?",
              a: "Every checked part comes with a warranty. If it doesn’t fit your vehicle, contact us to arrange a return. The warranty period is shown on your invoice.",
            },
            {
              q: "Can you fit parts at my home or garage?",
              a: "No. We only fit parts at our on-site workshop at the yard. Bring your vehicle in during opening hours.",
            },
            {
              q: "Can you fit the part for me?",
              a: "Yes, at our on-site workshop. Add fitting at checkout, then bring your vehicle to the yard during opening hours.",
            },
          ]}
        />{" "}
        <SiteFooter />
      </div>{" "}
    </>
  );
}
