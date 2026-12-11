"use client";
// Generated from overland4x4-prototype/index.html — same markup, styles and behaviour as the prototype.
import { Fragment, useEffect, useRef } from "react";
import { motion, useMotionValue, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import Link from "next/link";
import SiteLogo from "@/components/layout/SiteLogo";
import SiteFooter from "@/components/layout/SiteFooter";
import HeaderSearch from "@/components/layout/HeaderSearch";
import HelpBand from "@/components/layout/HelpBand";
import Swipe, { SwipeDots } from "@/components/ui/swipe";
import JustArrivedCarousel from "@/components/home/just-arrived-carousel";
import MakesLogoCloud from "@/components/home/makes-logo-cloud";
import { DCLogic, useDC, dcBool } from "@/proto/runtime";

class HomeLogic extends DCLogic {
  constructor(props) {
    super(props);
    this.state = {
      slide: 0,
      tab: "v",
      prod: 0,
      fMake: "",
      fModel: "",
      fYear: "",
      fPart: "",
      fHint: false,
    };
  }
  componentDidMount() {
    // Checked after mount (not during render) so server and client markup match.
    this.setState({ timed: this.autoplayOn() });
    this.startTimer();
  }
  componentWillUnmount() {
    if (this.timer) clearInterval(this.timer);
    if (this.sT) clearTimeout(this.sT);
  }
  autoplayOn() {
    if ((this.props.autoplay ?? true) === false) return false;
    // Design spec: autoplay pauses for reduced-motion users.
    if (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return false;
    return true;
  }
  startTimer() {
    if (this.timer) clearInterval(this.timer);
    if (!this.autoplayOn()) return;
    this.timer = setInterval(
      () => this.setState({ slide: ((this.state.slide || 0) + 1) % 3, tick: (this.state.tick || 0) + 1 }),
      5500,
    );
  }
  goTo(i) {
    // tick restarts the progress bar even when the same slide is picked again.
    this.setState({ slide: (i + 3) % 3, tick: (this.state.tick || 0) + 1 });
    this.startTimer();
  }
  finderVals() {
    const st = this.state || {};
    const M = {
      Ford: ["Ranger", "Everest"],
      Toyota: ["Hilux", "LandCruiser 200", "LandCruiser 79", "Prado", "Fortuner"],
      Nissan: ["Patrol", "Navara"],
      Mitsubishi: ["Pajero", "Triton"],
      Isuzu: ["D-Max", "MU-X"],
    };
    const years = [];
    for (let y = 2024; y >= 2005; y--) years.push(String(y));
    const make = st.fMake || "",
      model = st.fModel || "",
      year = st.fYear || "",
      part = (st.fPart || "").trim();
    const ready = !!(make && model);
    const vehicle = (year ? year + " " : "") + make + " " + model;
    return {
      makeList: Object.keys(M),
      modelList: make ? M[make] : [],
      yearList: model ? years : [],
      fMake: make,
      fModel: model,
      fYear: year,
      fPart: st.fPart || "",
      noMake: !make,
      noModel: !model,
      modelPh: make ? "Select model" : "Pick a make first",
      opMake: "1",
      opModel: make ? "1" : "0.55",
      opYear: model ? "1" : "0.55",
      onMake: (e) => this.setState({ fMake: e.target.value, fModel: "", fYear: "", fHint: false }),
      onModel: (e) => this.setState({ fModel: e.target.value, fYear: "", fHint: false }),
      onYear: (e) => this.setState({ fYear: e.target.value }),
      onPart: (e) => this.setState({ fPart: e.target.value }),
      onFindEarly: () => this.setState({ fHint: true }),
      onReset: () => this.setState({ fMake: "", fModel: "", fYear: "", fPart: "", fHint: false }),
      pickRanger: () => this.setState({ fMake: "Ford", fModel: "Ranger", fYear: "", fHint: false }),
      pickHilux: () => this.setState({ fMake: "Toyota", fModel: "Hilux", fYear: "", fHint: false }),
      isRanger: make === "Ford" && model === "Ranger",
      isHilux: make === "Toyota" && model === "Hilux",
      noSubmit: (e) => {
        if (e && e.preventDefault) e.preventDefault();
      },
      fReady: ready,
      fNotReady: !ready,
      fShowHint: !ready && !!st.fHint,
      hintText: make
        ? "Now pick your model to see parts that fit."
        : "Pick your make and model first, so we only show parts that fit.",
      fVehicle: vehicle,
      fSummary: part ? "“" + part + "” parts" : "all parts",
    };
  }
  renderVals() {
    const i = (this.state && this.state.slide) || 0;
    const tab = (this.state && this.state.tab) || "v";
    const p = (this.state && this.state.prod) || 0;
    const vals = {};
    for (let k = 0; k < 3; k++) {
      const on = k === i;
      vals["s" + k] = on ? 1 : 0;
      vals["k" + k] = on ? "1.08" : "1";
      vals["t" + k] = on ? "translateY(0)" : "translateY(18px)";
      vals["p" + k] = on ? "auto" : "none";
      vals["go" + k] = () => this.goTo(k);
    }

    return {
      ...vals,
      ...this.finderVals(),
      num: "0" + (i + 1),
      tick: (this.state && this.state.tick) || 0,
      timed: !(this.state && this.state.timed === false),
      prev: () => this.goTo(i - 1),
      next: () => this.goTo(i + 1),
      isVehicle: tab === "v",
      isPart: tab === "p",
      tabV: () => this.setState({ tab: "v" }),
      tabP: () => this.setState({ tab: "p" }),
      tabVBg: tab === "v" ? "#ffffff" : "transparent",
      tabPBg: tab === "p" ? "#ffffff" : "transparent",
      tabVSh: tab === "v" ? "0 2px 8px rgba(15,18,22,0.10)" : "none",
      tabPSh: tab === "p" ? "0 2px 8px rgba(15,18,22,0.10)" : "none",
      trackX: "translateX(-" + p * 320 + "px)",
      prevP: () => this.setState({ prod: Math.max(0, p - 1) }),
      nextP: () => this.setState({ prod: Math.min(3, p + 1) }),
    };
  }
}

// Trust strip under the part finder (icon paths are 24×24, stroke-based).
const TRUST_ITEMS = [
  {
    title: "Recycled & quality used",
    sub: "Checked · [X]-day warranty",
    icon: (
      <>
        <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
        <path d="M8.5 12l2.5 2.5 4.5-5" />
      </>
    ),
  },
  {
    title: "Nationwide delivery",
    sub: "Or collect from the yard",
    icon: (
      <>
        <path d="M3 6h11v10H3zM14 10h4l3 3v3h-7" />
        <circle cx="7" cy="18" r="2" />
        <circle cx="17" cy="18" r="2" />
      </>
    ),
  },
  {
    title: "On-site fitting",
    sub: "At our yard workshop",
    icon: <path d="M15 4a5 5 0 0 0-4.6 7L3 18.4 5.6 21l7.4-7.4A5 5 0 0 0 20 9l-3 3-3-1-1-3z" />,
  },
  {
    title: "Talk to a 4x4 expert",
    sub: "Call or WhatsApp",
    icon: <path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z" />,
  },
];

// "What are you looking for?" cards: 8 cards = two full rows of 4. Names match the Categories page.
// Photos are from Pexels (free licence, no attribution required), resized to 800px wide:
//   lights 1003849 · wheels 30902478 · engines 24819303 · suspension 34357291
//   gearbox 248539 · cooling 19200977 · bullbars 16033917 · diffs 8986137
// `pos` is the object-position for photos whose part is not in the centre of the crop.
const CATEGORIES = [
  { name: "Lights", href: "/categories/lights", img: "/assets/categories/lights.jpg" },
  { name: "Wheels & Tyres", href: "/shop", img: "/assets/categories/wheels.jpg" },
  { name: "Engines & Turbos", href: "/shop", img: "/assets/categories/engines.jpg" },
  { name: "Suspension & Steering", href: "/shop", img: "/assets/categories/suspension.jpg" },
  { name: "Gearbox & Transfer", href: "/shop", img: "/assets/categories/gearbox.jpg" },
  { name: "Cooling & Radiators", href: "/shop", img: "/assets/categories/cooling.jpg", pos: "50% 30%" },
  { name: "Bull Bars & Body", href: "/shop", img: "/assets/categories/bullbars.jpg" },
  { name: "Diffs & Axles", href: "/shop", img: "/assets/categories/diffs.jpg" },
];

// Promo banners after the category cards: two stacked cards on the left, one large card on the
// right. When the row scrolls into view the large card slides in from the right and the left cards
// from above and below (.promo-* in globals.css).
// Photos from Pexels: lift 16342979 · fitting 11756878 · Hilux 18240251.
const PROMO_SMALL = [
  {
    from: "top",
    tint: "#edf2ea",
    eyebrow: "Tested before sale",
    title: "Suspension & lift kits",
    cta: "Shop now",
    href: "/shop",
    img: "/assets/promo/lift.jpg",
  },
  {
    from: "bottom",
    tint: "#f6ede4",
    eyebrow: "Workshop fitting",
    title: "We fit what you buy",
    cta: "Book fitting",
    href: "/fitting",
    img: "/assets/promo/fitting.jpg",
  },
];

function PromoArrow() {
  return (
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
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function PromoBanners() {
  const ref = useRef(null);
  // 1 = cards travel in; set to 0 after mount for reduced motion (then they only fade in). Read
  // after mount, not during render, so server and client markup match.
  const travel = useRef(1);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) travel.current = 0;
  }, []);
  // Scroll-linked (Framer Motion): progress runs 0 → 1 while the row's top moves from the bottom of
  // the viewport to 30% from the top, so the cards travel in as the visitor scrolls: the top card
  // from the top-left, the bottom card from the bottom-left, the large card from the right edge.
  // Only forward: `reached` keeps the furthest progress, so scrolling back up never sends the cards out.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "start 0.3"] });
  const reached = useMotionValue(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (v > reached.get()) reached.set(v);
  });
  const prog = useSpring(reached, { stiffness: 140, damping: 30, restDelta: 0.001 });
  const opacity = useTransform(prog, [0, 0.55], [0, 1]);
  const rest = (v) => (1 - Math.min(1, Math.max(0, v))) * travel.current; // 1 at start → 0 in place
  const scale = useTransform(prog, (v) => 1 - 0.1 * rest(v));
  const leftX = useTransform(prog, (v) => `${-24 * rest(v)}vw`);
  const topY = useTransform(prog, (v) => `${-30 * rest(v)}vh`);
  const bottomY = useTransform(prog, (v) => `${30 * rest(v)}vh`);
  const rightX = useTransform(prog, (v) => `${38 * rest(v)}vw`);
  const motionFor = { top: { x: leftX, y: topY }, bottom: { x: leftX, y: bottomY } };

  return (
    <div className="promo-outer">
      <section ref={ref} aria-label="Offers" className="promo swipe">
        <div className="promo-left">
          {PROMO_SMALL.map((p) => (
            <motion.div
              key={p.title}
              className="promo-card is-small"
              style={{ background: p.tint, opacity, scale, ...motionFor[p.from] }}
            >
              <img className="promo-img" src={p.img} alt="" loading="lazy" decoding="async" />
              <div className="promo-text">
                <span className="promo-eyebrow">{p.eyebrow}</span>
                <h3 className="promo-title">{p.title}</h3>
              </div>
              <Link href={p.href} className="promo-link" aria-label={`${p.cta}: ${p.title}`}>
                {p.cta}
                <PromoArrow />
              </Link>
            </motion.div>
          ))}
        </div>
        <motion.div className="promo-card is-large" style={{ background: "#efebe6", opacity, scale, x: rightX }}>
          <img className="promo-img" src="/assets/promo/hilux-wide.jpg" alt="" loading="lazy" decoding="async" />
          <div className="promo-text">
            <span className="promo-eyebrow">New in the yard</span>
            <h3 className="promo-title is-large">Ranger &amp; Hilux parts</h3>
            <p className="promo-lede">
              Lights, doors, axles and bull bars from Rangers and Hiluxes we’ve just broken. Each part is checked
              before it’s listed.
            </p>
            <span className="promo-tag">From [PRICE]</span>
          </div>
          <Link href="/shop" className="promo-link" aria-label="Shop now: Ranger & Hilux parts">
            Shop now
            <PromoArrow />
          </Link>
        </motion.div>
      </section>
      <SwipeDots target={ref} label="Offer" />
    </div>
  );
}

// Ranger and Hilux spotlight: the two vehicles most of the business is about. Photos from Pexels
// (free licence): Ranger 16058147 · Hilux 19143577.
const SPOTLIGHT = [
  {
    brand: "Ford",
    title: "Ford Ranger parts",
    text: "Lights, bull bars, engines, gearboxes, diffs and body panels for your Ranger, checked and photographed.",
    chips: ["Lights", "Bull bars", "Engines", "Gearboxes"],
    cta: "Shop Ranger parts",
    img: "/assets/vehicles/ranger.jpg",
    alt: "Orange Ford Ranger Wildtrak",
  },
  {
    brand: "Toyota",
    title: "Toyota Hilux parts",
    text: "Headlights, turbos, diffs, suspension and body parts for your Hilux, tested before they are listed.",
    chips: ["Lights", "Turbos", "Diffs", "Suspension"],
    cta: "Shop Hilux parts",
    img: "/assets/vehicles/hilux.jpg",
    alt: "Close-up of a Toyota Hilux headlight",
  },
];

function VehicleSpotlight() {
  return (
    <section
      aria-labelledby="sv-title"
      style={{ maxWidth: "var(--page-max)", margin: "0 auto", padding: "96px 24px 0" }}
    >
      <div style={{ marginBottom: "32px" }}>
        <span
          style={{
            fontSize: "14px",
            fontWeight: "500",
            letterSpacing: "1.5px",
            textTransform: "uppercase",
            color: "#2b6cc4",
          }}
        >
          Shop by vehicle
        </span>
        <h2
          id="sv-title"
          style={{
            margin: "8px 0 0",
            fontSize: "clamp(26px, 2.6vw, 36px)",
            fontWeight: "700",
            letterSpacing: "-1px",
            lineHeight: "1.1",
          }}
        >
          Ford Ranger and Toyota Hilux specialists
        </h2>
      </div>
      <Swipe className="sv-grid" bleed width="88%" label="Vehicle">
        {SPOTLIGHT.map((c) => (
          <Link key={c.title} href="/shop" className="sv-card" aria-label={`${c.cta}`}>
            <img src={c.img} alt={c.alt} loading="lazy" decoding="async" />
            <span className="sv-tag">{c.brand}</span>
            <h3 className="sv-title">{c.title}</h3>
            <p className="sv-text">{c.text}</p>
            <ul className="sv-chips">
              {c.chips.map((chip) => (
                <li key={chip}>{chip}</li>
              ))}
            </ul>
            <span className="sv-cta">
              {c.cta}
              <PromoArrow />
            </span>
          </Link>
        ))}
      </Swipe>
    </section>
  );
}

// "Why recycled" section: what recycled / quality used means here, in four plain points. Photo is
// the parts bench from /assets/cta/parts.jpg (Pexels, free licence).
const RECYCLED_POINTS = [
  {
    title: "Original manufacturer parts",
    text: "Taken from Rangers, Hiluxes and other 4x4s, so you get the same part the vehicle left the factory with.",
    icon: (
      <>
        <circle cx="12" cy="9" r="5" />
        <path d="M8.5 13.5L7 21l5-3 5 3-1.5-7.5" />
      </>
    ),
  },
  {
    title: "Checked before sale",
    text: "Each part is inspected, and tested where it can be, then listed with real photos of the exact part.",
    icon: (
      <>
        <rect x="5" y="4" width="14" height="17" rx="2" />
        <path d="M9 4h6v3H9zM9.5 14l2 2 3.5-4" />
      </>
    ),
  },
  {
    title: "Costs less than new",
    text: "A recycled part costs less than a new one, so repairs and upgrades stay affordable.",
    icon: (
      <>
        <path d="M20 12l-8 8-9-9V4h7z" />
        <circle cx="8" cy="8" r="1.5" />
      </>
    ),
  },
  {
    title: "Better for the planet",
    text: "Reusing a good part keeps it out of landfill and avoids making a new one.",
    icon: (
      <>
        <path d="M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5" />
        <path d="M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5" />
      </>
    ),
  },
];

function RecycledSection() {
  return (
    <section className="rc" aria-labelledby="rc-title">
      <div className="rc-hero">
        <img src="/assets/cta/parts.jpg" alt="" loading="lazy" decoding="async" />
        <div className="rc-hero-text">
          <span className="rc-eyebrow">
            <i aria-hidden="true" />
            Recycled &amp; quality used
          </span>
          <h2 id="rc-title" className="rc-title">
            Quality used parts, given a second life
          </h2>
          <p className="rc-lede">
            Every part comes from a 4x4 we’ve dismantled at our yard. We check it, photograph it and sell it for less
            than new.
          </p>
          <Link href="/shop" className="rc-btn">
            Browse recycled parts
            <PromoArrow />
          </Link>
        </div>
      </div>
      <Swipe as="ul" className="rc-grid" bleed width="80%" label="Reason">
        {RECYCLED_POINTS.map((pt) => (
          <li key={pt.title} className="rc-card">
            <span className="rc-icon">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {pt.icon}
              </svg>
            </span>
            <h3>{pt.title}</h3>
            <p>{pt.text}</p>
          </li>
        ))}
      </Swipe>
    </section>
  );
}

export default function HomeView() {
  const v = useDC(HomeLogic);
  return (
    <>
      <div style={{ width: "100%", background: "#f1f3f6", paddingBottom: "0" }}>
        <section aria-label="Featured" style={{ padding: "16px 16px 0" }}>
          <div
            style={{
              position: "relative",
              display: "flex",
              flexDirection: "column",
              // Hero fills the whole first screen on any screen size (no height cap; 16px is the
              // section's top padding). The finder card overlaps its bottom by 84px, so its tabs
              // show at the bottom of the screen and the fields come into view on scroll.
              minHeight: "calc(100svh - 16px)",
              paddingBottom: "124px",
              borderRadius: "32px",
              overflow: "hidden",
              background: "#0f1216",
            }}
          >
            <div className="hero-bg hero-bg-1" style={{ position: "absolute", inset: "0", opacity: v.s0, transition: "opacity 1s ease" }}>
              <img
                src="/assets/hero/ranger.jpg"
                fetchPriority="high"
                alt="Ford Ranger 4x4 with bull bar parked on the road"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "80% 50%",
                  transform: `scale(${v.k0 ?? ""})`,
                  transition: "transform 7s ease-out",
                }}
              />
            </div>{" "}
            <div className="hero-bg hero-bg-2" style={{ position: "absolute", inset: "0", opacity: v.s1, transition: "opacity 1s ease" }}>
              <img
                src="/assets/hero/hilux.jpg"
                alt="Toyota Hilux kicking up dust on a dirt track"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "58% 50%",
                  transform: `scale(${v.k1 ?? ""})`,
                  transition: "transform 7s ease-out",
                }}
              />
            </div>{" "}
            <div className="hero-bg hero-bg-3" style={{ position: "absolute", inset: "0", opacity: v.s2, transition: "opacity 1s ease" }}>
              <img
                src="/assets/hero/workshop.jpg"
                alt="Mechanic fitting a part under the bonnet in the workshop"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "70% 50%",
                  transform: `scale(${v.k2 ?? ""})`,
                  transition: "transform 7s ease-out",
                }}
              />
            </div>{" "}
            <div
              className="hero-scrim"
              style={{
                position: "absolute",
                inset: "0",
                // Left scrim keeps the copy readable on every slide; top scrim keeps the nav readable on bright
                // photos; bottom scrim sits under the slider controls.
                background:
                  "linear-gradient(90deg, rgba(8,10,14,0.86) 0%, rgba(8,10,14,0.58) 38%, rgba(8,10,14,0.12) 66%, rgba(8,10,14,0) 82%), linear-gradient(180deg, rgba(8,10,14,0.6) 0%, rgba(8,10,14,0) 26%), linear-gradient(0deg, rgba(8,10,14,0.55) 0%, rgba(8,10,14,0) 32%)",
              }}
            />{" "}
            <header
              style={{
                position: "relative",
                zIndex: "3",
                maxWidth: "var(--hero-max)",
                width: "100%",
                margin: "0 auto",
                padding: "clamp(12px, 2.4vh, 24px) 32px",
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
                <a href="#" className="navlink" aria-current="page">
                  Home
                </a>{" "}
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
                <HeaderSearch />{" "}
                <Link
                  href="/profile"
                  aria-label="My account"
                  className="glass glass-btn"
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
                  className="glass glass-btn"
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
                    0
                  </span>
                </Link>{" "}
                <button
                  type="button"
                  className="menu-btn glass glass-btn"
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
              className="hero-copy"
              style={{
                position: "relative",
                zIndex: "2",
                maxWidth: "var(--hero-max)",
                width: "100%",
                flex: "1 1 auto",
                margin: "0 auto",
                padding: "clamp(8px, 2vh, 48px) 32px 0",
                display: "grid",
                gridTemplateColumns: "minmax(0, 1fr)",
                alignItems: "start",
                alignContent: "center",
              }}
            >
              <div
                style={{
                  gridArea: "1 / 1",
                  maxWidth: "860px",
                  opacity: v.s0,
                  transform: v.t0,
                  transition: "opacity .8s ease, transform .8s ease",
                  pointerEvents: v.p0,
                  color: "#ffffff",
                }}
              >
                <span
                  className="glass"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "6px 14px",
                    borderRadius: "999px",
                    fontSize: "13px",
                    fontWeight: "500",
                    letterSpacing: "0.2px",
                  }}
                >
                  <span style={{ width: "8px", height: "8px", borderRadius: "999px", background: "#3fa34d" }} />
                  Recycled · Ford Ranger specialists
                </span>{" "}
                <h1
                  className="hero-title"
                  style={{
                    margin: "clamp(14px, 2.2vh, 22px) 0 0",
                    maxWidth: "13em",
                    fontSize: "clamp(38px, min(4.6vw, 6.5vh), 68px)",
                    lineHeight: "1.04",
                    fontWeight: "700",
                    letterSpacing: "-0.03em",
                  }}
                >
                  Ford Ranger parts,
                  <br />
                  checked and ready.
                </h1>{" "}
                <p
                  className="hero-lede"
                  style={{
                    margin: "clamp(12px, 2vh, 20px) 0 0",
                    fontSize: "clamp(16px, 2.3vh, 18px)",
                    lineHeight: "1.6",
                    color: "rgba(255,255,255,0.8)",
                    maxWidth: "500px",
                  }}
                >
                  Recycled, quality used parts for your Ranger: lights, bull bars, engines, gearboxes and more.
                  Checked, photographed and delivered.
                </p>{" "}
                <div style={{ marginTop: "clamp(16px, 2.6vh, 26px)", display: "flex", flexWrap: "wrap", gap: "10px" }}>
                  <Link href="/shop" className="hero-btn hero-btn-primary">
                    Shop Ranger parts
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
                  </Link>{" "}
                  <Link href="/request-part" className="glass hero-btn hero-btn-glass">
                    Request a part
                  </Link>{" "}
                </div>{" "}
              </div>{" "}
              <div
                style={{
                  gridArea: "1 / 1",
                  maxWidth: "860px",
                  opacity: v.s1,
                  transform: v.t1,
                  transition: "opacity .8s ease, transform .8s ease",
                  pointerEvents: v.p1,
                  color: "#ffffff",
                }}
              >
                <span
                  className="glass"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "6px 14px",
                    borderRadius: "999px",
                    fontSize: "13px",
                    fontWeight: "500",
                    letterSpacing: "0.2px",
                  }}
                >
                  <span style={{ width: "8px", height: "8px", borderRadius: "999px", background: "#f08c2e" }} />
                  Recycled · Toyota Hilux specialists
                </span>{" "}
                <h1
                  className="hero-title"
                  style={{
                    margin: "clamp(14px, 2.2vh, 22px) 0 0",
                    maxWidth: "13em",
                    fontSize: "clamp(38px, min(4.6vw, 6.5vh), 68px)",
                    lineHeight: "1.04",
                    fontWeight: "700",
                    letterSpacing: "-0.03em",
                  }}
                >
                  Toyota Hilux parts,
                  <br />
                  tested and ready to fit.
                </h1>{" "}
                <p
                  className="hero-lede"
                  style={{
                    margin: "clamp(12px, 2vh, 20px) 0 0",
                    fontSize: "clamp(16px, 2.3vh, 18px)",
                    lineHeight: "1.6",
                    color: "rgba(255,255,255,0.8)",
                    maxWidth: "500px",
                  }}
                >
                  Recycled, quality used Hilux parts, from headlights and turbos to diffs and suspension. Not online
                  yet? Send us a photo and we’ll find it.
                </p>{" "}
                <div style={{ marginTop: "clamp(16px, 2.6vh, 26px)", display: "flex", flexWrap: "wrap", gap: "10px" }}>
                  <Link href="/shop" className="hero-btn hero-btn-light">
                    Shop Hilux parts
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
                  </Link>{" "}
                  <Link href="/contact" className="glass hero-btn hero-btn-glass">
                    WhatsApp a photo
                  </Link>{" "}
                </div>{" "}
              </div>{" "}
              <div
                style={{
                  gridArea: "1 / 1",
                  maxWidth: "860px",
                  opacity: v.s2,
                  transform: v.t2,
                  transition: "opacity .8s ease, transform .8s ease",
                  pointerEvents: v.p2,
                  color: "#ffffff",
                }}
              >
                <span
                  className="glass"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "6px 14px",
                    borderRadius: "999px",
                    fontSize: "13px",
                    fontWeight: "500",
                    letterSpacing: "0.2px",
                  }}
                >
                  <span style={{ width: "8px", height: "8px", borderRadius: "999px", background: "#9fc3ef" }} />
                  Workshop fitting
                </span>{" "}
                <h1
                  className="hero-title"
                  style={{
                    margin: "clamp(14px, 2.2vh, 22px) 0 0",
                    maxWidth: "13em",
                    fontSize: "clamp(38px, min(4.6vw, 6.5vh), 68px)",
                    lineHeight: "1.04",
                    fontWeight: "700",
                    letterSpacing: "-0.03em",
                  }}
                >
                  Buy the part.
                  <br />
                  We’ll fit it at our workshop.
                </h1>{" "}
                <p
                  className="hero-lede"
                  style={{
                    margin: "clamp(12px, 2vh, 20px) 0 0",
                    fontSize: "clamp(16px, 2.3vh, 18px)",
                    lineHeight: "1.6",
                    color: "rgba(255,255,255,0.8)",
                    maxWidth: "500px",
                  }}
                >
                  Our on-site workshop fits the parts you buy from us. Add fitting at checkout and bring your vehicle to
                  the yard.
                </p>{" "}
                <div style={{ marginTop: "clamp(16px, 2.6vh, 26px)", display: "flex", flexWrap: "wrap", gap: "10px" }}>
                  <Link href="/fitting" className="hero-btn hero-btn-primary">
                    How fitting works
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
                  </Link>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
            <div style={{ position: "relative", zIndex: "3", marginTop: "clamp(16px, 3vh, 48px)" }}>
              <div
                style={{
                  maxWidth: "var(--hero-max)",
                  margin: "0 auto",
                  padding: "0 32px",
                  display: "flex",
                  alignItems: "center",
                  gap: "20px",
                  color: "#ffffff",
                }}
              >
                <span
                  className="hero-count"
                  style={{
                    fontSize: "14px",
                    fontWeight: "500",
                    letterSpacing: "1px",
                    fontVariantNumeric: "tabular-nums",
                    minWidth: "56px",
                  }}
                >
                  {`${v.num ?? ""} `}
                  <span style={{ color: "rgba(255,255,255,0.5)" }}>/ 03</span>
                </span>{" "}
                <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
                  {[0, 1, 2].map((k) => (
                    <button
                      key={k}
                      type="button"
                      className="hero-dot"
                      aria-label={`Slide ${k + 1}`}
                      aria-current={v["s" + k] ? "true" : undefined}
                      onClick={v["go" + k]}
                    >
                      <span
                        key={v["s" + k] ? `on-${v.tick}` : "off"}
                        className={`hero-dot-fill${v["s" + k] ? " is-active" : ""}${v.timed ? " is-timed" : ""}`}
                      />
                    </button>
                  ))}
                </div>{" "}
                <div style={{ marginLeft: "auto", display: "flex", gap: "10px" }}>
                  <button
                    type="button"
                    aria-label="Previous slide"
                    onClick={v.prev}
                    className="glass hero-arrow"
                  >
                    <svg
                      width="20"
                      height="20"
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
                  </button>{" "}
                  <button
                    type="button"
                    aria-label="Next slide"
                    onClick={v.next}
                    className="glass hero-arrow"
                  >
                    <svg
                      width="20"
                      height="20"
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
                </div>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </section>{" "}
        <section
          style={{ position: "relative", zIndex: "5", maxWidth: "var(--page-max)", margin: "-84px auto 0", padding: "0 24px" }}
        >
          <form
            onSubmit={v.noSubmit}
            style={{
              background: "#ffffff",
              borderRadius: "28px",
              padding: "24px",
              boxShadow: "0 24px 64px rgba(15,18,22,0.14)",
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
              <div style={{ display: "inline-flex", padding: "5px", borderRadius: "999px", background: "#f1f3f6" }}>
                <button
                  type="button"
                  onClick={v.tabV}
                  style={{
                    height: "40px",
                    padding: "0 20px",
                    border: "0",
                    borderRadius: "999px",
                    background: v.tabVBg,
                    color: "#1b1f24",
                    font: "inherit",
                    fontSize: "15px",
                    fontWeight: "500",
                    boxShadow: v.tabVSh,
                    cursor: "pointer",
                  }}
                >
                  Find by vehicle
                </button>{" "}
                <button
                  type="button"
                  onClick={v.tabP}
                  style={{
                    height: "40px",
                    padding: "0 20px",
                    border: "0",
                    borderRadius: "999px",
                    background: v.tabPBg,
                    color: "#1b1f24",
                    font: "inherit",
                    fontSize: "15px",
                    fontWeight: "500",
                    boxShadow: v.tabPSh,
                    cursor: "pointer",
                  }}
                >
                  Part number
                </button>{" "}
              </div>{" "}
              <span style={{ fontSize: "15px", color: "#5b6470" }}>
                {"Not sure? "}
                <a href="#" style={{ fontWeight: "500" }}>
                  Send a photo on WhatsApp
                </a>
              </span>{" "}
            </div>{" "}
            {v.isVehicle ? (
              <>
                <div className="vq-row">
                  <span>Most searched:</span>
                  <button type="button" className={`vq-chip${v.isRanger ? " is-on" : ""}`} onClick={v.pickRanger}>
                    Ford Ranger
                  </button>
                  <button type="button" className={`vq-chip${v.isHilux ? " is-on" : ""}`} onClick={v.pickHilux}>
                    Toyota Hilux
                  </button>
                </div>{" "}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "stretch" }}>
                  <label
                    style={{
                      flex: "1 1 180px",
                      display: "flex",
                      flexDirection: "column",
                      gap: "4px",
                      padding: "10px 18px",
                      borderRadius: "18px",
                      background: "#f1f3f6",
                      fontSize: "13px",
                      color: "#5b6470",
                      opacity: v.opMake,
                      transition: "opacity .2s",
                    }}
                  >
                    1 · Make
                    <select
                      value={v.fMake ?? ""}
                      onChange={v.onMake}
                      style={{
                        border: "0",
                        background: "transparent",
                        font: "inherit",
                        fontSize: "16px",
                        fontWeight: "500",
                        color: "#1b1f24",
                        padding: "0",
                        outline: "none",
                        width: "100%",
                      }}
                    >
                      <option value="">Select make</option>
                      {(v.makeList || []).map((m, $index) => (
                        <Fragment key={$index}>
                          <option value={m ?? ""}>{m}</option>
                        </Fragment>
                      ))}
                    </select>
                  </label>{" "}
                  <label
                    style={{
                      flex: "1 1 180px",
                      display: "flex",
                      flexDirection: "column",
                      gap: "4px",
                      padding: "10px 18px",
                      borderRadius: "18px",
                      background: "#f1f3f6",
                      fontSize: "13px",
                      color: "#5b6470",
                      opacity: v.opModel,
                      transition: "opacity .2s",
                    }}
                  >
                    2 · Model
                    <select
                      value={v.fModel ?? ""}
                      onChange={v.onModel}
                      disabled={dcBool(v.noMake)}
                      style={{
                        border: "0",
                        background: "transparent",
                        font: "inherit",
                        fontSize: "16px",
                        fontWeight: "500",
                        color: "#1b1f24",
                        padding: "0",
                        outline: "none",
                        width: "100%",
                      }}
                    >
                      <option value="">{v.modelPh}</option>
                      {(v.modelList || []).map((m, $index) => (
                        <Fragment key={$index}>
                          <option value={m ?? ""}>{m}</option>
                        </Fragment>
                      ))}
                    </select>
                  </label>{" "}
                  <label
                    style={{
                      flex: "1 1 140px",
                      display: "flex",
                      flexDirection: "column",
                      gap: "4px",
                      padding: "10px 18px",
                      borderRadius: "18px",
                      background: "#f1f3f6",
                      fontSize: "13px",
                      color: "#5b6470",
                      opacity: v.opYear,
                      transition: "opacity .2s",
                    }}
                  >
                    3 · Year
                    <select
                      value={v.fYear ?? ""}
                      onChange={v.onYear}
                      disabled={dcBool(v.noModel)}
                      style={{
                        border: "0",
                        background: "transparent",
                        font: "inherit",
                        fontSize: "16px",
                        fontWeight: "500",
                        color: "#1b1f24",
                        padding: "0",
                        outline: "none",
                        width: "100%",
                      }}
                    >
                      <option value="">Any year</option>
                      {(v.yearList || []).map((y, $index) => (
                        <Fragment key={$index}>
                          <option value={y ?? ""}>{y}</option>
                        </Fragment>
                      ))}
                    </select>
                  </label>{" "}
                  <label
                    style={{
                      flex: "1 1 200px",
                      display: "flex",
                      flexDirection: "column",
                      gap: "4px",
                      padding: "10px 18px",
                      borderRadius: "18px",
                      background: "#f1f3f6",
                      fontSize: "13px",
                      color: "#5b6470",
                      opacity: v.opMake,
                      transition: "opacity .2s",
                    }}
                  >
                    Part (optional)
                    <input
                      type="text"
                      value={v.fPart ?? ""}
                      onChange={v.onPart}
                      placeholder="e.g. headlight, turbo"
                      style={{
                        border: "0",
                        background: "transparent",
                        font: "inherit",
                        fontSize: "16px",
                        fontWeight: "500",
                        color: "#1b1f24",
                        padding: "0",
                        outline: "none",
                        width: "100%",
                      }}
                    />
                  </label>{" "}
                  {v.fReady ? (
                    <>
                      <Link
                        href="/shop"
                        style={{
                          flex: "0 0 auto",
                          minHeight: "64px",
                          padding: "0 32px",
                          borderRadius: "18px",
                          background: "#2b6cc4",
                          color: "#ffffff",
                          textDecoration: "none",
                          fontSize: "17px",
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
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          aria-hidden="true"
                        >
                          <circle cx="11" cy="11" r="7" />
                          <path d="M20 20l-4-4" />
                        </svg>
                        Find parts
                      </Link>{" "}
                    </>
                  ) : null}{" "}
                  {v.fNotReady ? (
                    <>
                      <button
                        type="button"
                        onClick={v.onFindEarly}
                        style={{
                          flex: "0 0 auto",
                          minHeight: "64px",
                          padding: "0 32px",
                          border: "0",
                          borderRadius: "18px",
                          background: "#c9ced6",
                          color: "#ffffff",
                          font: "inherit",
                          fontSize: "17px",
                          fontWeight: "500",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: "10px",
                          cursor: "pointer",
                        }}
                      >
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          aria-hidden="true"
                        >
                          <circle cx="11" cy="11" r="7" />
                          <path d="M20 20l-4-4" />
                        </svg>
                        Find parts
                      </button>{" "}
                    </>
                  ) : null}{" "}
                </div>{" "}
                {v.fShowHint ? (
                  <>
                    <div
                      role="alert"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        padding: "12px 16px",
                        borderRadius: "16px",
                        background: "#fbefe2",
                        color: "#1b1f24",
                        fontSize: "15px",
                      }}
                    >
                      <span
                        style={{
                          width: "24px",
                          height: "24px",
                          borderRadius: "999px",
                          background: "#f08c2e",
                          color: "#1b1f24",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontWeight: "700",
                          fontSize: "14px",
                          flex: "none",
                        }}
                      >
                        !
                      </span>
                      {v.hintText}
                    </div>{" "}
                  </>
                ) : null}{" "}
                {v.fReady ? (
                  <>
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        alignItems: "center",
                        gap: "10px",
                        padding: "12px 16px",
                        borderRadius: "16px",
                        background: "#e9f5eb",
                        fontSize: "15px",
                        color: "#1b1f24",
                      }}
                    >
                      <span
                        style={{
                          width: "24px",
                          height: "24px",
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
                      <span>
                        {"We’ll show "}
                        <b style={{ fontWeight: "500" }}>{v.fSummary}</b>
                        {" that fit your "}
                        <b style={{ fontWeight: "500" }}>{v.fVehicle}</b>, and remember it for next time.
                      </span>
                      <button
                        type="button"
                        onClick={v.onReset}
                        style={{
                          marginLeft: "auto",
                          border: "0",
                          background: "none",
                          color: "#2360b8",
                          font: "inherit",
                          fontSize: "14px",
                          fontWeight: "500",
                          cursor: "pointer",
                          padding: "6px 0",
                        }}
                      >
                        Clear
                      </button>
                    </div>{" "}
                  </>
                ) : null}{" "}
              </>
            ) : null}{" "}
            {v.isPart ? (
              <>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                  <label
                    style={{
                      flex: "1 1 400px",
                      display: "flex",
                      flexDirection: "column",
                      gap: "4px",
                      padding: "10px 18px",
                      borderRadius: "18px",
                      background: "#f1f3f6",
                      fontSize: "13px",
                      color: "#5b6470",
                    }}
                  >
                    Part number
                    <input
                      type="text"
                      placeholder="e.g. 81150-0K700"
                      style={{
                        border: "0",
                        background: "transparent",
                        font: "inherit",
                        fontSize: "16px",
                        fontWeight: "500",
                        color: "#1b1f24",
                        padding: "0",
                        outline: "none",
                      }}
                    />
                  </label>{" "}
                  <Link
                    href="/shop"
                    style={{
                      flex: "0 0 auto",
                      minHeight: "64px",
                      padding: "0 32px",
                      borderRadius: "18px",
                      background: "#2b6cc4",
                      color: "#ffffff",
                      textDecoration: "none",
                      fontSize: "17px",
                      fontWeight: "500",
                      display: "flex",
                      alignItems: "center",
                    }}
                  >
                    Search
                  </Link>{" "}
                </div>{" "}
              </>
            ) : null}{" "}
          </form>{" "}
        </section>{" "}
        <VehicleSpotlight />
        <section style={{ maxWidth: "var(--page-max)", margin: "0 auto", padding: "96px 24px 0" }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: "16px",
              marginBottom: "32px",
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
                Categories
              </span>{" "}
              <h2
                style={{
                  margin: "8px 0 0",
                  fontSize: "clamp(26px, 2.6vw, 36px)",
                  fontWeight: "700",
                  letterSpacing: "-1px",
                  lineHeight: "1.1",
                }}
              >
                What are you looking for?
              </h2>{" "}
            </div>{" "}
            <Link
              href="/categories"
              style={{
                height: "48px",
                padding: "0 22px",
                borderRadius: "999px",
                border: "1px solid #c9ced6",
                color: "#1b1f24",
                textDecoration: "none",
                fontWeight: "500",
                display: "inline-flex",
                alignItems: "center",
              }}
            >
              All categories
            </Link>{" "}
          </div>{" "}
          <Swipe className="cat-grid" bleed width="44%" label="Category">
            {CATEGORIES.map((c) => (
              <Link key={c.name} href={c.href} className="cat-card">
                <div className="cat-media">
                  <img
                    src={c.img}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    style={c.pos ? { objectPosition: c.pos } : undefined}
                  />
                </div>
                <div className="cat-body">
                  <span className="cat-title">{c.name}</span>
                  <span className="cat-arrow">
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
                </div>
              </Link>
            ))}
          </Swipe>{" "}
        </section>{" "}
        <PromoBanners />
        <MakesLogoCloud />
        <section style={{ maxWidth: "var(--page-max)", margin: "0 auto", padding: "112px 24px 0" }}>
          <JustArrivedCarousel />
        </section>{" "}
        <RecycledSection />
        {/* CTA cards (promo style): tinted card, photo on the right fading into the tint.
            Photos from Pexels: yard 35503906 · workshop 8478259. */}
        <Swipe as="section" className="cta-grid" width="90%" label="Offer" aria-label="Help finding and fitting parts">
          <div className="cta-card" style={{ background: "#eef1f4" }}>
            <img className="cta-img" src="/assets/cta/yard.jpg" alt="" loading="lazy" decoding="async" />
            <div className="cta-text">
              <span className="cta-eyebrow">
                <i aria-hidden="true" style={{ background: "#f08c2e" }} />
                Can’t find it?
              </span>
              <h2 className="cta-title">We’ll find the part for you.</h2>
              <p className="cta-lede">
                Most parts are still in the yard, not online yet. Tell us what you need and we’ll reply with photos and
                a price.
              </p>
            </div>
            <div className="cta-actions">
              <Link href="/request-part" className="cta-btn">
                Request a part
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
              <Link href="/contact" className="cta-link">
                Send a photo on WhatsApp
              </Link>
            </div>
          </div>
          <div className="cta-card" style={{ background: "#e8eef8" }}>
            <img className="cta-img" src="/assets/cta/workshop.jpg" alt="" loading="lazy" decoding="async" />
            <div className="cta-text">
              <span className="cta-eyebrow">
                <i aria-hidden="true" style={{ background: "#2b6cc4" }} />
                Workshop
              </span>
              <h2 className="cta-title">Fitted at our workshop.</h2>
              <p className="cta-lede">
                Add fitting at checkout, then bring your vehicle to our on-site workshop at the yard. We don’t offer
                home or mobile fitting.
              </p>
            </div>
            <div className="cta-actions">
              <Link href="/fitting" className="cta-btn">
                How fitting works
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
              <Link href="/fitting" className="cta-link">
                Book a fitting slot
              </Link>
            </div>
          </div>
        </Swipe>{" "}
        <section className="steps" aria-labelledby="steps-title">
          <div className="steps-head">
            <div>
              <span className="steps-eyebrow">How it works</span>
              <h2 id="steps-title" className="steps-title">
                Your part in three steps
              </h2>
            </div>
            <p className="steps-sub">From finding the part to fitting it, one team at the yard handles it all.</p>
          </div>
          <Swipe as="ol" className="steps-list" bleed width="82%" label="Step">
            {[
              {
                n: "01",
                title: "Find or request",
                text: "Search online, or send your vehicle and the part you need on WhatsApp.",
                icon: (
                  <>
                    <circle cx="11" cy="11" r="7" />
                    <path d="M20 20l-3.5-3.5" />
                  </>
                ),
              },
              {
                n: "02",
                title: "We confirm the fit",
                text: "You get real photos of the exact part, and we check it fits, before you pay.",
                icon: (
                  <>
                    <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
                    <circle cx="12" cy="13" r="3.5" />
                  </>
                ),
              },
              {
                n: "03",
                title: "Deliver, collect or fit",
                text: "Shipped to your door, picked up from the yard, or fitted at our yard workshop.",
                icon: (
                  <>
                    <path d="M3 6h11v10H3zM14 10h4l3 3v3h-7" />
                    <circle cx="7" cy="18" r="2" />
                    <circle cx="17" cy="18" r="2" />
                  </>
                ),
              },
            ].map((step) => (
              <li key={step.n} className="step">
                <div className="step-top">
                  <span className="step-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      {step.icon}
                    </svg>
                  </span>
                  <span className="step-num">Step {step.n}</span>
                </div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-text">{step.text}</p>
              </li>
            ))}
          </Swipe>
        </section>{" "}
        {/* Photo from Pexels (19311694): Land Cruiser in the desert. */}
        <HelpBand image="/assets/cta/desert.jpg" />{" "}
        <section
          aria-label="Why buy from OverLand 4x4"
          style={{ maxWidth: "var(--page-max)", margin: "0 auto", padding: "40px 24px 0" }}
        >
          <ul className="trust-bar">
            {TRUST_ITEMS.map((t) => (
              <li key={t.title} className="trust-item">
                <span className="trust-icon">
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
                    {t.icon}
                  </svg>
                </span>
                <div style={{ minWidth: "0" }}>
                  <div className="trust-title">{t.title}</div>
                  <div className="trust-sub">{t.sub}</div>
                </div>
              </li>
            ))}
          </ul>
        </section>{" "}
        <SiteFooter marginTop={80} />
        
      </div>{" "}
    </>
  );
}
