"use client";
// Generated from overland4x4-prototype/categories.html — same markup, styles and behaviour as the prototype.
import Link from "next/link";
import SiteFooter from "@/components/layout/SiteFooter";
import { DCLogic, useDC } from "@/proto/runtime";

class CategoriesLogic extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { group: 0, zone: 0 };
  }
  renderVals() {
    const st = this.state || {};
    const g = st.group || 0,
      z = st.zone || 0;
    const groupsOf = [1, 1, 1, 2, 2, 2, 2, 2, 2, 3];
    const zones = [
      [
        "Front end",
        "Everything at the nose of your 4x4: protection, lights and panels.",
        ["Bull bars & bumpers", "Headlights", "Grilles", "Bonnets & guards"],
      ],
      [
        "Engine bay",
        "Engines and the parts that keep them running cool.",
        ["Complete engines", "Turbos & injectors", "Radiators & fans", "Alternators & starters"],
      ],
      [
        "Cabin & interior",
        "Seats, dash, electronics and everything inside.",
        ["Seats", "Dash & clusters", "ECUs & modules", "Switches & wiring"],
      ],
      [
        "Drivetrain",
        "The parts that send power to the wheels.",
        ["Gearboxes", "Transfer cases", "Diffs & axles", "Tailshafts"],
      ],
      [
        "Wheels & suspension",
        "Ride, handling and grip for on and off road.",
        ["Rims & tyres", "Coil-overs & shocks", "Steering racks", "Hubs & bearings"],
      ],
      [
        "Rear end",
        "Tray, tub and tail of the vehicle.",
        ["Tailgates", "Tail lights", "Rear bumpers & steps", "Towbars"],
      ],
    ];
    const v = {};
    let count = 0;
    for (let k = 0; k < 10; k++) {
      const on = g === 0 || groupsOf[k] === g;
      v["show" + k] = on;
      if (on) count++;
    }
    for (let k = 0; k < 4; k++) {
      v["f" + k] = () => this.setState({ group: k });
      v["fb" + k] = g === k ? "#1b1f24" : "transparent";
      v["fc" + k] = g === k ? "#ffffff" : "#1b1f24";
    }
    for (let k = 0; k < 6; k++) {
      const on = z === k;
      v["z" + k] = () => this.setState({ zone: k });
      v["zb" + k] = on ? "#2b6cc4" : "rgba(27,31,36,0.75)";
      v["zh" + k] = on ? "hot" : "";
      v["zcb" + k] = on ? "#ffffff" : "transparent";
      v["zcc" + k] = on ? "#1b1f24" : "#ffffff";
    }
    const Z = zones[z];
    return {
      ...v,
      countLabel: count + " categories",
      zNum: String(z + 1),
      zTitle: Z[0],
      zDesc: Z[1],
      zl0: Z[2][0],
      zl1: Z[2][1],
      zl2: Z[2][2],
      zl3: Z[2][3],
    };
  }
}

export default function CategoriesView() {
  const v = useDC(CategoriesLogic);
  return (
    <>
      <div style={{ width: "100%", background: "#f1f3f6" }}>
        <section aria-label="Categories" style={{ padding: "16px 16px 0" }}>
          <div
            className="page-hero"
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
                objectPosition: "60% 60%",
                opacity: "0.5",
              }}
            />{" "}
            <div
              style={{
                position: "absolute",
                inset: "0",
                background:
                  "linear-gradient(90deg, rgba(8,10,14,0.9) 0%, rgba(8,10,14,0.6) 50%, rgba(8,10,14,0.3) 100%)",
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
            <div className="glass sp-vehicle">
              <div className="sp-vehicle-head">
                <span>Your vehicle</span>
                <span className="sp-saved">
                  <i aria-hidden="true" />
                  Saved
                </span>
              </div>
              <div className="sp-vehicle-body">
                <div className="sp-vehicle-img">
                  <img src="/assets/vehicle-sand.svg" alt="" />
                </div>
                <div style={{ minWidth: "0" }}>
                  <p className="sp-vehicle-name">2018 Toyota Hilux SR5</p>
                  <div className="sp-vehicle-tags">
                    <span>2.8L diesel</span>
                    <span>Automatic</span>
                  </div>
                </div>
              </div>
              <div className="sp-vehicle-actions">
                <button type="button" className="sp-btn-light">
                  Change vehicle
                </button>
                <button type="button" className="sp-btn-ghost">
                  Clear
                </button>
              </div>
            </div>
            <div
              style={{
                position: "relative",
                zIndex: "2",
                maxWidth: "var(--hero-max)",
                margin: "0 auto",
                padding: "40px 32px 0",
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
                  style={{ display: "flex", gap: "8px", fontSize: "14px", color: "rgba(255,255,255,0.7)" }}
                >
                  <Link href="/" style={{ color: "rgba(255,255,255,0.85)", textDecoration: "none" }}>
                    Home
                  </Link>
                  <span>/</span>
                  <span style={{ color: "#ffffff" }}>Categories</span>
                </nav>{" "}
                <span className="sp-eyebrow">
                  <i aria-hidden="true" />
                  10 categories, from lights to diffs
                </span>
                <h1
                  style={{
                    margin: "0",
                    fontSize: "clamp(40px, 5vw, 72px)",
                    lineHeight: "1",
                    fontWeight: "700",
                    letterSpacing: "-2px",
                  }}
                >
                  Every part, sorted.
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
                  Browse by category, by area of the vehicle, or by make and model.
                </p>{" "}
                <form
                  role="search"
                  style={{
                    marginTop: "8px",
                    maxWidth: "640px",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "8px",
                    borderRadius: "999px",
                    background: "#ffffff",
                  }}
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#5b6470"
                    strokeWidth="2"
                    strokeLinecap="round"
                    aria-hidden="true"
                    style={{ marginLeft: "14px", flex: "none" }}
                  >
                    <circle cx="11" cy="11" r="7" />
                    <path d="M20 20l-4-4" />
                  </svg>{" "}
                  <label htmlFor="cat-q" style={{ position: "absolute", left: "-9999px" }}>
                    Find a category
                  </label>{" "}
                  <input
                    id="cat-q"
                    type="search"
                    placeholder="Find a category, e.g. turbo"
                    style={{
                      flex: "1",
                      minWidth: "0",
                      height: "48px",
                      border: "0",
                      outline: "none",
                      font: "inherit",
                      fontSize: "16px",
                      color: "#1b1f24",
                      background: "transparent",
                    }}
                  />{" "}
                  <button
                    type="submit"
                    style={{
                      height: "52px",
                      padding: "0 24px",
                      border: "0",
                      borderRadius: "999px",
                      background: "#2b6cc4",
                      color: "#ffffff",
                      font: "inherit",
                      fontSize: "16px",
                      fontWeight: "500",
                      cursor: "pointer",
                    }}
                  >
                    Search
                  </button>{" "}
                </form>{" "}
                <div className="sp-popular">
                  <span>Popular:</span>
                  {["Turbos", "Headlights", "Bull bars", "Radiators", "Diffs"].map((t) => (
                    <button key={t} type="button">
                      {t}
                    </button>
                  ))}
                </div>
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </section>{" "}
        <section
          style={{ position: "relative", zIndex: "5", maxWidth: "var(--page-max)", margin: "-46px auto 0", padding: "0 24px" }}
        >
          <div
            className="noscroll"
            style={{
              background: "#ffffff",
              borderRadius: "32px",
              padding: "16px",
              boxShadow: "0 24px 64px rgba(15,18,22,0.12)",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              overflowX: "auto",
            }}
          >
            <button
              type="button"
              onClick={v.f0}
              style={{
                flex: "0 0 auto",
                height: "60px",
                padding: "0 26px 0 20px",
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                border: "0",
                borderRadius: "999px",
                background: v.fb0,
                color: v.fc0,
                font: "inherit",
                fontSize: "16px",
                fontWeight: "500",
                cursor: "pointer",
                transition: "background .2s",
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="4" y="4" width="7" height="7" rx="2" /><rect x="13" y="4" width="7" height="7" rx="2" /><rect x="4" y="13" width="7" height="7" rx="2" /><rect x="13" y="13" width="7" height="7" rx="2" /></svg>
              All categories
            </button>{" "}
            <button
              type="button"
              onClick={v.f1}
              style={{
                flex: "0 0 auto",
                height: "60px",
                padding: "0 26px 0 20px",
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                border: "0",
                borderRadius: "999px",
                background: v.fb1,
                color: v.fc1,
                font: "inherit",
                fontSize: "16px",
                fontWeight: "500",
                cursor: "pointer",
                transition: "background .2s",
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 13l1.5-4.5A2 2 0 0 1 8.4 7h7.2a2 2 0 0 1 1.9 1.5L19 13v4H5z" /><circle cx="8" cy="17" r="1.5" /><circle cx="16" cy="17" r="1.5" /></svg>
              {"Body & exterior"}
            </button>{" "}
            <button
              type="button"
              onClick={v.f2}
              style={{
                flex: "0 0 auto",
                height: "60px",
                padding: "0 26px 0 20px",
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                border: "0",
                borderRadius: "999px",
                background: v.fb2,
                color: v.fc2,
                font: "inherit",
                fontSize: "16px",
                fontWeight: "500",
                cursor: "pointer",
                transition: "background .2s",
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3" /><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" /></svg>
              Mechanical
            </button>{" "}
            <button
              type="button"
              onClick={v.f3}
              style={{
                flex: "0 0 auto",
                height: "60px",
                padding: "0 26px 0 20px",
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                border: "0",
                borderRadius: "999px",
                background: v.fb3,
                color: v.fc3,
                font: "inherit",
                fontSize: "16px",
                fontWeight: "500",
                cursor: "pointer",
                transition: "background .2s",
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M13 3L5 13h6l-1 8 8-10h-6z" /></svg>
              {"Interior & electrical"}
            </button>{" "}
            <span
              style={{
                marginLeft: "auto",
                padding: "0 12px",
                fontSize: "14px",
                color: "#5b6470",
                whiteSpace: "nowrap",
              }}
            >
              {v.countLabel}
            </span>{" "}
          </div>{" "}
        </section>{" "}
        <section style={{ maxWidth: "var(--page-max)", margin: "0 auto", padding: "40px 24px 0" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "20px" }}>
            {v.show0 ? (
              <>
                <article
                  className="lift"
                  style={{
                    background: "#ffffff",
                    borderRadius: "28px",
                    padding: "14px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "16px",
                  }}
                >
                  <Link
                    href="/categories/lights"
                    aria-hidden="true"
                    tabIndex="-1"
                    style={{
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
                      style={{ width: "72%", height: "78%", objectFit: "contain" }}
                    />
                  </Link>{" "}
                  <div style={{ padding: "0 8px", display: "flex", flexDirection: "column", gap: "12px" }}>
                    <h3 style={{ margin: "0", fontSize: "21px", fontWeight: "700", letterSpacing: "-0.3px" }}>
                      <Link href="/categories/lights" style={{ color: "inherit", textDecoration: "none" }}>
                        Lights
                      </Link>
                    </h3>{" "}
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                      <Link href="/categories/lights" className="sublink">
                        Headlights
                      </Link>
                      <Link href="/categories/lights" className="sublink">
                        Tail lights
                      </Link>
                      <Link href="/categories/lights" className="sublink">
                        Indicators
                      </Link>
                      <Link href="/categories/lights" className="sublink">
                        {"Fog & driving lights"}
                      </Link>
                    </div>{" "}
                  </div>{" "}
                  <Link
                    href="/categories/lights"
                    style={{
                      margin: "2px 8px 8px",
                      height: "48px",
                      borderRadius: "999px",
                      border: "1px solid #c9ced6",
                      color: "#1b1f24",
                      textDecoration: "none",
                      fontWeight: "500",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "0 8px 0 20px",
                    }}
                  >
                    Shop all
                    <span
                      className="arrow"
                      style={{
                        width: "34px",
                        height: "34px",
                        borderRadius: "999px",
                        background: "#f1f3f6",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        transition: "background .2s, color .2s",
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
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </span>
                  </Link>{" "}
                </article>{" "}
              </>
            ) : null}{" "}
            {v.show1 ? (
              <>
                <article
                  className="lift"
                  style={{
                    background: "#ffffff",
                    borderRadius: "28px",
                    padding: "14px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "16px",
                  }}
                >
                  <Link
                    href="/categories/lights"
                    aria-hidden="true"
                    tabIndex="-1"
                    style={{
                      height: "200px",
                      borderRadius: "20px",
                      background: "#eef0f3",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <img
                      src="/assets/part-bullbar.svg"
                      alt=""
                      style={{ width: "72%", height: "78%", objectFit: "contain" }}
                    />
                  </Link>{" "}
                  <div style={{ padding: "0 8px", display: "flex", flexDirection: "column", gap: "12px" }}>
                    <h3 style={{ margin: "0", fontSize: "21px", fontWeight: "700", letterSpacing: "-0.3px" }}>
                      <Link href="/categories/lights" style={{ color: "inherit", textDecoration: "none" }}>
                        {"Body & Bull Bars"}
                      </Link>
                    </h3>{" "}
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                      <Link href="/categories/lights" className="sublink">
                        Bull bars
                      </Link>
                      <Link href="/categories/lights" className="sublink">
                        Bumpers
                      </Link>
                      <Link href="/categories/lights" className="sublink">
                        {"Doors & tailgates"}
                      </Link>
                      <Link href="/categories/lights" className="sublink">
                        {"Bonnets & guards"}
                      </Link>
                    </div>{" "}
                  </div>{" "}
                  <Link
                    href="/categories/lights"
                    style={{
                      margin: "2px 8px 8px",
                      height: "48px",
                      borderRadius: "999px",
                      border: "1px solid #c9ced6",
                      color: "#1b1f24",
                      textDecoration: "none",
                      fontWeight: "500",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "0 8px 0 20px",
                    }}
                  >
                    Shop all
                    <span
                      className="arrow"
                      style={{
                        width: "34px",
                        height: "34px",
                        borderRadius: "999px",
                        background: "#f1f3f6",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        transition: "background .2s, color .2s",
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
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </span>
                  </Link>{" "}
                </article>{" "}
              </>
            ) : null}{" "}
            {v.show2 ? (
              <>
                <article
                  className="lift"
                  style={{
                    background: "#ffffff",
                    borderRadius: "28px",
                    padding: "14px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "16px",
                  }}
                >
                  <Link
                    href="/categories/lights"
                    aria-hidden="true"
                    tabIndex="-1"
                    style={{
                      height: "200px",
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
                      style={{ width: "72%", height: "78%", objectFit: "contain" }}
                    />
                  </Link>{" "}
                  <div style={{ padding: "0 8px", display: "flex", flexDirection: "column", gap: "12px" }}>
                    <h3 style={{ margin: "0", fontSize: "21px", fontWeight: "700", letterSpacing: "-0.3px" }}>
                      <Link href="/categories/lights" style={{ color: "inherit", textDecoration: "none" }}>
                        {"Mirrors & Exterior"}
                      </Link>
                    </h3>{" "}
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                      <Link href="/categories/lights" className="sublink">
                        Side mirrors
                      </Link>
                      <Link href="/categories/lights" className="sublink">
                        Grilles
                      </Link>
                      <Link href="/categories/lights" className="sublink">
                        Flares
                      </Link>
                      <Link href="/categories/lights" className="sublink">
                        Door handles
                      </Link>
                    </div>{" "}
                  </div>{" "}
                  <Link
                    href="/categories/lights"
                    style={{
                      margin: "2px 8px 8px",
                      height: "48px",
                      borderRadius: "999px",
                      border: "1px solid #c9ced6",
                      color: "#1b1f24",
                      textDecoration: "none",
                      fontWeight: "500",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "0 8px 0 20px",
                    }}
                  >
                    Shop all
                    <span
                      className="arrow"
                      style={{
                        width: "34px",
                        height: "34px",
                        borderRadius: "999px",
                        background: "#f1f3f6",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        transition: "background .2s, color .2s",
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
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </span>
                  </Link>{" "}
                </article>{" "}
              </>
            ) : null}{" "}
            {v.show3 ? (
              <>
                <article
                  className="lift"
                  style={{
                    background: "#ffffff",
                    borderRadius: "28px",
                    padding: "14px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "16px",
                  }}
                >
                  <Link
                    href="/categories/lights"
                    aria-hidden="true"
                    tabIndex="-1"
                    style={{
                      height: "200px",
                      borderRadius: "20px",
                      background: "#e8eef8",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <img
                      src="/assets/part-engine.svg"
                      alt=""
                      style={{ width: "72%", height: "78%", objectFit: "contain" }}
                    />
                  </Link>{" "}
                  <div style={{ padding: "0 8px", display: "flex", flexDirection: "column", gap: "12px" }}>
                    <h3 style={{ margin: "0", fontSize: "21px", fontWeight: "700", letterSpacing: "-0.3px" }}>
                      <Link href="/categories/lights" style={{ color: "inherit", textDecoration: "none" }}>
                        {"Engines & Turbos"}
                      </Link>
                    </h3>{" "}
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                      <Link href="/categories/lights" className="sublink">
                        Complete engines
                      </Link>
                      <Link href="/categories/lights" className="sublink">
                        Turbos
                      </Link>
                      <Link href="/categories/lights" className="sublink">
                        Injectors
                      </Link>
                      <Link href="/categories/lights" className="sublink">
                        Alternators
                      </Link>
                    </div>{" "}
                  </div>{" "}
                  <Link
                    href="/categories/lights"
                    style={{
                      margin: "2px 8px 8px",
                      height: "48px",
                      borderRadius: "999px",
                      border: "1px solid #c9ced6",
                      color: "#1b1f24",
                      textDecoration: "none",
                      fontWeight: "500",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "0 8px 0 20px",
                    }}
                  >
                    Shop all
                    <span
                      className="arrow"
                      style={{
                        width: "34px",
                        height: "34px",
                        borderRadius: "999px",
                        background: "#f1f3f6",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        transition: "background .2s, color .2s",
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
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </span>
                  </Link>{" "}
                </article>{" "}
              </>
            ) : null}{" "}
            {v.show4 ? (
              <>
                <article
                  className="lift"
                  style={{
                    background: "#ffffff",
                    borderRadius: "28px",
                    padding: "14px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "16px",
                  }}
                >
                  <Link
                    href="/categories/lights"
                    aria-hidden="true"
                    tabIndex="-1"
                    style={{
                      height: "200px",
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
                      style={{ width: "72%", height: "78%", objectFit: "contain" }}
                    />
                  </Link>{" "}
                  <div style={{ padding: "0 8px", display: "flex", flexDirection: "column", gap: "12px" }}>
                    <h3 style={{ margin: "0", fontSize: "21px", fontWeight: "700", letterSpacing: "-0.3px" }}>
                      <Link href="/categories/lights" style={{ color: "inherit", textDecoration: "none" }}>
                        {"Cooling & Radiators"}
                      </Link>
                    </h3>{" "}
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                      <Link href="/categories/lights" className="sublink">
                        Radiators
                      </Link>
                      <Link href="/categories/lights" className="sublink">
                        {"Fans & shrouds"}
                      </Link>
                      <Link href="/categories/lights" className="sublink">
                        Intercoolers
                      </Link>
                      <Link href="/categories/lights" className="sublink">
                        A/C condensers
                      </Link>
                    </div>{" "}
                  </div>{" "}
                  <Link
                    href="/categories/lights"
                    style={{
                      margin: "2px 8px 8px",
                      height: "48px",
                      borderRadius: "999px",
                      border: "1px solid #c9ced6",
                      color: "#1b1f24",
                      textDecoration: "none",
                      fontWeight: "500",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "0 8px 0 20px",
                    }}
                  >
                    Shop all
                    <span
                      className="arrow"
                      style={{
                        width: "34px",
                        height: "34px",
                        borderRadius: "999px",
                        background: "#f1f3f6",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        transition: "background .2s, color .2s",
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
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </span>
                  </Link>{" "}
                </article>{" "}
              </>
            ) : null}{" "}
            {v.show5 ? (
              <>
                <article
                  className="lift"
                  style={{
                    background: "#ffffff",
                    borderRadius: "28px",
                    padding: "14px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "16px",
                  }}
                >
                  <Link
                    href="/categories/lights"
                    aria-hidden="true"
                    tabIndex="-1"
                    style={{
                      height: "200px",
                      borderRadius: "20px",
                      background: "#eef0f3",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <img
                      src="/assets/part-gearbox.svg"
                      alt=""
                      style={{ width: "72%", height: "78%", objectFit: "contain" }}
                    />
                  </Link>{" "}
                  <div style={{ padding: "0 8px", display: "flex", flexDirection: "column", gap: "12px" }}>
                    <h3 style={{ margin: "0", fontSize: "21px", fontWeight: "700", letterSpacing: "-0.3px" }}>
                      <Link href="/categories/lights" style={{ color: "inherit", textDecoration: "none" }}>
                        {"Gearbox & Transfer"}
                      </Link>
                    </h3>{" "}
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                      <Link href="/categories/lights" className="sublink">
                        Manual gearboxes
                      </Link>
                      <Link href="/categories/lights" className="sublink">
                        Auto transmissions
                      </Link>
                      <Link href="/categories/lights" className="sublink">
                        Transfer cases
                      </Link>
                      <Link href="/categories/lights" className="sublink">
                        Clutches
                      </Link>
                    </div>{" "}
                  </div>{" "}
                  <Link
                    href="/categories/lights"
                    style={{
                      margin: "2px 8px 8px",
                      height: "48px",
                      borderRadius: "999px",
                      border: "1px solid #c9ced6",
                      color: "#1b1f24",
                      textDecoration: "none",
                      fontWeight: "500",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "0 8px 0 20px",
                    }}
                  >
                    Shop all
                    <span
                      className="arrow"
                      style={{
                        width: "34px",
                        height: "34px",
                        borderRadius: "999px",
                        background: "#f1f3f6",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        transition: "background .2s, color .2s",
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
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </span>
                  </Link>{" "}
                </article>{" "}
              </>
            ) : null}{" "}
            {v.show6 ? (
              <>
                <article
                  className="lift"
                  style={{
                    background: "#ffffff",
                    borderRadius: "28px",
                    padding: "14px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "16px",
                  }}
                >
                  <Link
                    href="/categories/lights"
                    aria-hidden="true"
                    tabIndex="-1"
                    style={{
                      height: "200px",
                      borderRadius: "20px",
                      background: "#e8eef8",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <img
                      src="/assets/part-diff.svg"
                      alt=""
                      style={{ width: "72%", height: "78%", objectFit: "contain" }}
                    />
                  </Link>{" "}
                  <div style={{ padding: "0 8px", display: "flex", flexDirection: "column", gap: "12px" }}>
                    <h3 style={{ margin: "0", fontSize: "21px", fontWeight: "700", letterSpacing: "-0.3px" }}>
                      <Link href="/categories/lights" style={{ color: "inherit", textDecoration: "none" }}>
                        {"Diffs & Axles"}
                      </Link>
                    </h3>{" "}
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                      <Link href="/categories/lights" className="sublink">
                        Front diffs
                      </Link>
                      <Link href="/categories/lights" className="sublink">
                        Rear diffs
                      </Link>
                      <Link href="/categories/lights" className="sublink">
                        Axle housings
                      </Link>
                      <Link href="/categories/lights" className="sublink">
                        Tailshafts
                      </Link>
                    </div>{" "}
                  </div>{" "}
                  <Link
                    href="/categories/lights"
                    style={{
                      margin: "2px 8px 8px",
                      height: "48px",
                      borderRadius: "999px",
                      border: "1px solid #c9ced6",
                      color: "#1b1f24",
                      textDecoration: "none",
                      fontWeight: "500",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "0 8px 0 20px",
                    }}
                  >
                    Shop all
                    <span
                      className="arrow"
                      style={{
                        width: "34px",
                        height: "34px",
                        borderRadius: "999px",
                        background: "#f1f3f6",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        transition: "background .2s, color .2s",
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
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </span>
                  </Link>{" "}
                </article>{" "}
              </>
            ) : null}{" "}
            {v.show7 ? (
              <>
                <article
                  className="lift"
                  style={{
                    background: "#ffffff",
                    borderRadius: "28px",
                    padding: "14px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "16px",
                  }}
                >
                  <Link
                    href="/categories/lights"
                    aria-hidden="true"
                    tabIndex="-1"
                    style={{
                      height: "200px",
                      borderRadius: "20px",
                      background: "#fbefe2",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <img
                      src="/assets/part-suspension.svg"
                      alt=""
                      style={{ width: "72%", height: "78%", objectFit: "contain" }}
                    />
                  </Link>{" "}
                  <div style={{ padding: "0 8px", display: "flex", flexDirection: "column", gap: "12px" }}>
                    <h3 style={{ margin: "0", fontSize: "21px", fontWeight: "700", letterSpacing: "-0.3px" }}>
                      <Link href="/categories/lights" style={{ color: "inherit", textDecoration: "none" }}>
                        {"Suspension & Steering"}
                      </Link>
                    </h3>{" "}
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                      <Link href="/categories/lights" className="sublink">
                        Coil-overs
                      </Link>
                      <Link href="/categories/lights" className="sublink">
                        Leaf springs
                      </Link>
                      <Link href="/categories/lights" className="sublink">
                        Steering racks
                      </Link>
                      <Link href="/categories/lights" className="sublink">
                        Control arms
                      </Link>
                    </div>{" "}
                  </div>{" "}
                  <Link
                    href="/categories/lights"
                    style={{
                      margin: "2px 8px 8px",
                      height: "48px",
                      borderRadius: "999px",
                      border: "1px solid #c9ced6",
                      color: "#1b1f24",
                      textDecoration: "none",
                      fontWeight: "500",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "0 8px 0 20px",
                    }}
                  >
                    Shop all
                    <span
                      className="arrow"
                      style={{
                        width: "34px",
                        height: "34px",
                        borderRadius: "999px",
                        background: "#f1f3f6",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        transition: "background .2s, color .2s",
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
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </span>
                  </Link>{" "}
                </article>{" "}
              </>
            ) : null}{" "}
            {v.show8 ? (
              <>
                <article
                  className="lift"
                  style={{
                    background: "#ffffff",
                    borderRadius: "28px",
                    padding: "14px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "16px",
                  }}
                >
                  <Link
                    href="/categories/lights"
                    aria-hidden="true"
                    tabIndex="-1"
                    style={{
                      height: "200px",
                      borderRadius: "20px",
                      background: "#eef0f3",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <img
                      src="/assets/part-wheel.svg"
                      alt=""
                      style={{ width: "72%", height: "78%", objectFit: "contain" }}
                    />
                  </Link>{" "}
                  <div style={{ padding: "0 8px", display: "flex", flexDirection: "column", gap: "12px" }}>
                    <h3 style={{ margin: "0", fontSize: "21px", fontWeight: "700", letterSpacing: "-0.3px" }}>
                      <Link href="/categories/lights" style={{ color: "inherit", textDecoration: "none" }}>
                        {"Wheels & Tyres"}
                      </Link>
                    </h3>{" "}
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                      <Link href="/categories/lights" className="sublink">
                        Alloy wheels
                      </Link>
                      <Link href="/categories/lights" className="sublink">
                        Steel wheels
                      </Link>
                      <Link href="/categories/lights" className="sublink">
                        Tyres
                      </Link>
                      <Link href="/categories/lights" className="sublink">
                        Spare wheel carriers
                      </Link>
                    </div>{" "}
                  </div>{" "}
                  <Link
                    href="/categories/lights"
                    style={{
                      margin: "2px 8px 8px",
                      height: "48px",
                      borderRadius: "999px",
                      border: "1px solid #c9ced6",
                      color: "#1b1f24",
                      textDecoration: "none",
                      fontWeight: "500",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "0 8px 0 20px",
                    }}
                  >
                    Shop all
                    <span
                      className="arrow"
                      style={{
                        width: "34px",
                        height: "34px",
                        borderRadius: "999px",
                        background: "#f1f3f6",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        transition: "background .2s, color .2s",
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
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </span>
                  </Link>{" "}
                </article>{" "}
              </>
            ) : null}{" "}
            {v.show9 ? (
              <>
                <article
                  className="lift"
                  style={{
                    background: "#ffffff",
                    borderRadius: "28px",
                    padding: "14px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "16px",
                  }}
                >
                  <Link
                    href="/categories/lights"
                    aria-hidden="true"
                    tabIndex="-1"
                    style={{
                      height: "200px",
                      borderRadius: "20px",
                      background: "#e8eef8",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <img
                      src="/assets/part-seat.svg"
                      alt=""
                      style={{ width: "72%", height: "78%", objectFit: "contain" }}
                    />
                  </Link>{" "}
                  <div style={{ padding: "0 8px", display: "flex", flexDirection: "column", gap: "12px" }}>
                    <h3 style={{ margin: "0", fontSize: "21px", fontWeight: "700", letterSpacing: "-0.3px" }}>
                      <Link href="/categories/lights" style={{ color: "inherit", textDecoration: "none" }}>
                        {"Interior & Electrical"}
                      </Link>
                    </h3>{" "}
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                      <Link href="/categories/lights" className="sublink">
                        Seats
                      </Link>
                      <Link href="/categories/lights" className="sublink">
                        {"Dash & clusters"}
                      </Link>
                      <Link href="/categories/lights" className="sublink">
                        {"ECUs & modules"}
                      </Link>
                      <Link href="/categories/lights" className="sublink">
                        {"Switches & wiring"}
                      </Link>
                    </div>{" "}
                  </div>{" "}
                  <Link
                    href="/categories/lights"
                    style={{
                      margin: "2px 8px 8px",
                      height: "48px",
                      borderRadius: "999px",
                      border: "1px solid #c9ced6",
                      color: "#1b1f24",
                      textDecoration: "none",
                      fontWeight: "500",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "0 8px 0 20px",
                    }}
                  >
                    Shop all
                    <span
                      className="arrow"
                      style={{
                        width: "34px",
                        height: "34px",
                        borderRadius: "999px",
                        background: "#f1f3f6",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        transition: "background .2s, color .2s",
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
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </span>
                  </Link>{" "}
                </article>{" "}
              </>
            ) : null}{" "}
          </div>{" "}
        </section>{" "}
        <section style={{ maxWidth: "var(--page-max)", margin: "0 auto", padding: "112px 24px 0" }}>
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
                Shop by area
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
                Tap where the part goes
              </h2>
            </div>{" "}
          </div>{" "}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
            <div
              style={{
                flex: "3 1 560px",
                borderRadius: "32px",
                background: "#0f1216",
                padding: "32px",
                display: "flex",
                flexDirection: "column",
                gap: "24px",
                overflow: "hidden",
              }}
            >
              <div style={{ position: "relative", width: "100%", aspectRatio: "640 / 310" }}>
                <img
                  src="/assets/vehicle-sand.svg"
                  alt="Side view of a 4x4 with numbered areas"
                  style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "contain" }}
                />{" "}
                <button
                  type="button"
                  aria-label="Front end"
                  onClick={v.z0}
                  className={v.zh0}
                  style={{
                    position: "absolute",
                    left: "94%",
                    top: "56%",
                    transform: "translate(-50%, -50%)",
                    width: "44px",
                    height: "44px",
                    borderRadius: "999px",
                    border: "3px solid #ffffff",
                    background: v.zb0,
                    color: "#ffffff",
                    font: "inherit",
                    fontSize: "15px",
                    fontWeight: "700",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    transition: "background .2s",
                  }}
                >
                  1
                </button>{" "}
                <button
                  type="button"
                  aria-label="Engine bay"
                  onClick={v.z1}
                  className={v.zh1}
                  style={{
                    position: "absolute",
                    left: "76%",
                    top: "40%",
                    transform: "translate(-50%, -50%)",
                    width: "44px",
                    height: "44px",
                    borderRadius: "999px",
                    border: "3px solid #ffffff",
                    background: v.zb1,
                    color: "#ffffff",
                    font: "inherit",
                    fontSize: "15px",
                    fontWeight: "700",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    transition: "background .2s",
                  }}
                >
                  2
                </button>{" "}
                <button
                  type="button"
                  aria-label={"Cabin & interior"}
                  onClick={v.z2}
                  className={v.zh2}
                  style={{
                    position: "absolute",
                    left: "40%",
                    top: "34%",
                    transform: "translate(-50%, -50%)",
                    width: "44px",
                    height: "44px",
                    borderRadius: "999px",
                    border: "3px solid #ffffff",
                    background: v.zb2,
                    color: "#ffffff",
                    font: "inherit",
                    fontSize: "15px",
                    fontWeight: "700",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    transition: "background .2s",
                  }}
                >
                  3
                </button>{" "}
                <button
                  type="button"
                  aria-label="Drivetrain"
                  onClick={v.z3}
                  className={v.zh3}
                  style={{
                    position: "absolute",
                    left: "52%",
                    top: "76%",
                    transform: "translate(-50%, -50%)",
                    width: "44px",
                    height: "44px",
                    borderRadius: "999px",
                    border: "3px solid #ffffff",
                    background: v.zb3,
                    color: "#ffffff",
                    font: "inherit",
                    fontSize: "15px",
                    fontWeight: "700",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    transition: "background .2s",
                  }}
                >
                  4
                </button>{" "}
                <button
                  type="button"
                  aria-label={"Wheels & suspension"}
                  onClick={v.z4}
                  className={v.zh4}
                  style={{
                    position: "absolute",
                    left: "26%",
                    top: "77%",
                    transform: "translate(-50%, -50%)",
                    width: "44px",
                    height: "44px",
                    borderRadius: "999px",
                    border: "3px solid #ffffff",
                    background: v.zb4,
                    color: "#ffffff",
                    font: "inherit",
                    fontSize: "15px",
                    fontWeight: "700",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    transition: "background .2s",
                  }}
                >
                  5
                </button>{" "}
                <button
                  type="button"
                  aria-label="Rear end"
                  onClick={v.z5}
                  className={v.zh5}
                  style={{
                    position: "absolute",
                    left: "9%",
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                    width: "44px",
                    height: "44px",
                    borderRadius: "999px",
                    border: "3px solid #ffffff",
                    background: v.zb5,
                    color: "#ffffff",
                    font: "inherit",
                    fontSize: "15px",
                    fontWeight: "700",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    transition: "background .2s",
                  }}
                >
                  6
                </button>{" "}
              </div>{" "}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                <button
                  type="button"
                  onClick={v.z0}
                  style={{
                    height: "40px",
                    padding: "0 16px",
                    borderRadius: "999px",
                    border: "1px solid rgba(255,255,255,0.25)",
                    background: v.zcb0,
                    color: v.zcc0,
                    font: "inherit",
                    fontSize: "14px",
                    fontWeight: "500",
                    cursor: "pointer",
                  }}
                >
                  1 · Front end
                </button>{" "}
                <button
                  type="button"
                  onClick={v.z1}
                  style={{
                    height: "40px",
                    padding: "0 16px",
                    borderRadius: "999px",
                    border: "1px solid rgba(255,255,255,0.25)",
                    background: v.zcb1,
                    color: v.zcc1,
                    font: "inherit",
                    fontSize: "14px",
                    fontWeight: "500",
                    cursor: "pointer",
                  }}
                >
                  2 · Engine bay
                </button>{" "}
                <button
                  type="button"
                  onClick={v.z2}
                  style={{
                    height: "40px",
                    padding: "0 16px",
                    borderRadius: "999px",
                    border: "1px solid rgba(255,255,255,0.25)",
                    background: v.zcb2,
                    color: v.zcc2,
                    font: "inherit",
                    fontSize: "14px",
                    fontWeight: "500",
                    cursor: "pointer",
                  }}
                >
                  {"3 · Cabin & interior"}
                </button>{" "}
                <button
                  type="button"
                  onClick={v.z3}
                  style={{
                    height: "40px",
                    padding: "0 16px",
                    borderRadius: "999px",
                    border: "1px solid rgba(255,255,255,0.25)",
                    background: v.zcb3,
                    color: v.zcc3,
                    font: "inherit",
                    fontSize: "14px",
                    fontWeight: "500",
                    cursor: "pointer",
                  }}
                >
                  4 · Drivetrain
                </button>{" "}
                <button
                  type="button"
                  onClick={v.z4}
                  style={{
                    height: "40px",
                    padding: "0 16px",
                    borderRadius: "999px",
                    border: "1px solid rgba(255,255,255,0.25)",
                    background: v.zcb4,
                    color: v.zcc4,
                    font: "inherit",
                    fontSize: "14px",
                    fontWeight: "500",
                    cursor: "pointer",
                  }}
                >
                  {"5 · Wheels & suspension"}
                </button>{" "}
                <button
                  type="button"
                  onClick={v.z5}
                  style={{
                    height: "40px",
                    padding: "0 16px",
                    borderRadius: "999px",
                    border: "1px solid rgba(255,255,255,0.25)",
                    background: v.zcb5,
                    color: v.zcc5,
                    font: "inherit",
                    fontSize: "14px",
                    fontWeight: "500",
                    cursor: "pointer",
                  }}
                >
                  6 · Rear end
                </button>{" "}
              </div>{" "}
            </div>{" "}
            <div
              style={{
                flex: "2 1 360px",
                background: "#ffffff",
                borderRadius: "32px",
                padding: "32px",
                display: "flex",
                flexDirection: "column",
                gap: "6px",
              }}
            >
              <span style={{ fontSize: "14px", color: "#5b6470" }}>{`Area ${v.zNum ?? ""} of 6`}</span>{" "}
              <h3 style={{ margin: "0 0 4px", fontSize: "30px", fontWeight: "700", letterSpacing: "-0.5px" }}>
                {v.zTitle}
              </h3>{" "}
              <p style={{ margin: "0 0 10px", fontSize: "16px", lineHeight: "1.55", color: "#5b6470" }}>{v.zDesc}</p>{" "}
              <Link href="/shop" className="zlink">
                {v.zl0}
                <span>→</span>
              </Link>{" "}
              <Link href="/shop" className="zlink">
                {v.zl1}
                <span>→</span>
              </Link>{" "}
              <Link href="/shop" className="zlink">
                {v.zl2}
                <span>→</span>
              </Link>{" "}
              <Link href="/shop" className="zlink">
                {v.zl3}
                <span>→</span>
              </Link>{" "}
              <Link
                href="/shop"
                style={{
                  marginTop: "20px",
                  height: "52px",
                  borderRadius: "999px",
                  background: "#2b6cc4",
                  color: "#ffffff",
                  textDecoration: "none",
                  fontWeight: "500",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >{`Shop ${v.zTitle ?? ""} parts`}</Link>{" "}
            </div>{" "}
          </div>{" "}
        </section>{" "}
        <section style={{ maxWidth: "var(--page-max)", margin: "0 auto", padding: "112px 24px 0" }}>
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
                Shop by vehicle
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
                {"Makes & models"}
              </h2>
            </div>{" "}
            <Link
              href="/shop"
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
              All makes
            </Link>{" "}
          </div>{" "}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "20px" }}>
            <div
              className="lift"
              style={{
                background: "#ffffff",
                borderRadius: "28px",
                padding: "24px",
                display: "flex",
                flexDirection: "column",
                gap: "14px",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "22px", fontWeight: "700", letterSpacing: "-0.3px" }}>Toyota</span>
                <Link
                  href="/shop"
                  aria-label="All Toyota parts"
                  className="arrow"
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "999px",
                    background: "#f1f3f6",
                    color: "#1b1f24",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "background .2s, color .2s",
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
                </Link>
              </div>{" "}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                <Link href="/shop" className="sublink">
                  Hilux
                </Link>
                <Link href="/shop" className="sublink">
                  LandCruiser 200
                </Link>
                <Link href="/shop" className="sublink">
                  LandCruiser 79
                </Link>
                <Link href="/shop" className="sublink">
                  Prado
                </Link>
                <Link href="/shop" className="sublink">
                  Fortuner
                </Link>
              </div>{" "}
            </div>{" "}
            <div
              className="lift"
              style={{
                background: "#ffffff",
                borderRadius: "28px",
                padding: "24px",
                display: "flex",
                flexDirection: "column",
                gap: "14px",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "22px", fontWeight: "700", letterSpacing: "-0.3px" }}>Nissan</span>
                <Link
                  href="/shop"
                  aria-label="All Nissan parts"
                  className="arrow"
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "999px",
                    background: "#f1f3f6",
                    color: "#1b1f24",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "background .2s, color .2s",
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
                </Link>
              </div>{" "}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                <Link href="/shop" className="sublink">
                  Patrol Y61
                </Link>
                <Link href="/shop" className="sublink">
                  Patrol Y62
                </Link>
                <Link href="/shop" className="sublink">
                  Navara
                </Link>
              </div>{" "}
            </div>{" "}
            <div
              className="lift"
              style={{
                background: "#ffffff",
                borderRadius: "28px",
                padding: "24px",
                display: "flex",
                flexDirection: "column",
                gap: "14px",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "22px", fontWeight: "700", letterSpacing: "-0.3px" }}>Mitsubishi</span>
                <Link
                  href="/shop"
                  aria-label="All Mitsubishi parts"
                  className="arrow"
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "999px",
                    background: "#f1f3f6",
                    color: "#1b1f24",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "background .2s, color .2s",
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
                </Link>
              </div>{" "}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                <Link href="/shop" className="sublink">
                  Pajero
                </Link>
                <Link href="/shop" className="sublink">
                  Triton
                </Link>
                <Link href="/shop" className="sublink">
                  Pajero Sport
                </Link>
              </div>{" "}
            </div>{" "}
            <div
              className="lift"
              style={{
                background: "#ffffff",
                borderRadius: "28px",
                padding: "24px",
                display: "flex",
                flexDirection: "column",
                gap: "14px",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "22px", fontWeight: "700", letterSpacing: "-0.3px" }}>Isuzu</span>
                <Link
                  href="/shop"
                  aria-label="All Isuzu parts"
                  className="arrow"
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "999px",
                    background: "#f1f3f6",
                    color: "#1b1f24",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "background .2s, color .2s",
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
                </Link>
              </div>{" "}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                <Link href="/shop" className="sublink">
                  D-Max
                </Link>
                <Link href="/shop" className="sublink">
                  MU-X
                </Link>
              </div>{" "}
            </div>{" "}
            <div
              className="lift"
              style={{
                background: "#ffffff",
                borderRadius: "28px",
                padding: "24px",
                display: "flex",
                flexDirection: "column",
                gap: "14px",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "22px", fontWeight: "700", letterSpacing: "-0.3px" }}>Ford</span>
                <Link
                  href="/shop"
                  aria-label="All Ford parts"
                  className="arrow"
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "999px",
                    background: "#f1f3f6",
                    color: "#1b1f24",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "background .2s, color .2s",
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
                </Link>
              </div>{" "}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                <Link href="/shop" className="sublink">
                  Ranger
                </Link>
                <Link href="/shop" className="sublink">
                  Everest
                </Link>
              </div>{" "}
            </div>{" "}
            <div
              className="lift"
              style={{
                background: "#ffffff",
                borderRadius: "28px",
                padding: "24px",
                display: "flex",
                flexDirection: "column",
                gap: "14px",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "22px", fontWeight: "700", letterSpacing: "-0.3px" }}>Land Rover</span>
                <Link
                  href="/shop"
                  aria-label="All Land Rover parts"
                  className="arrow"
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "999px",
                    background: "#f1f3f6",
                    color: "#1b1f24",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "background .2s, color .2s",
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
                </Link>
              </div>{" "}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                <Link href="/shop" className="sublink">
                  Defender
                </Link>
                <Link href="/shop" className="sublink">
                  Discovery
                </Link>
              </div>{" "}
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
