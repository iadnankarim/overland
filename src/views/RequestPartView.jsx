"use client";
// Generated from overland4x4-prototype/request-part.html — same markup, styles and behaviour as the prototype.
import Link from "next/link";
import SiteFooter from "@/components/layout/SiteFooter";
import { DCLogic, useDC } from "@/proto/runtime";

class RequestPartLogic extends DCLogic {
  constructor(props) {
    super(props);
    this.state = {
      step: 0,
      make: "",
      model: "",
      year: "",
      vin: "",
      part: "",
      pno: "",
      notes: "",
      sd: 3,
      cd: 0,
      name: "",
      phone: "",
      email: "",
      city: "",
      rp: 0,
      gt: 0,
      photos: false,
      tried: false,
      cart: 0,
    };
  }
  chipVals(name, n, cur) {
    const v = {};
    for (let k = 0; k < n; k++) {
      const on = cur === k;
      v[name + k] = () => this.setState({ [name]: k });
      v[name + "bd" + k] = on ? "#2b6cc4" : "#e2e5ea";
      v[name + "bg" + k] = on ? "#2b6cc4" : "#ffffff";
      v[name + "fg" + k] = on ? "#ffffff" : "#1b1f24";
    }
    return v;
  }
  renderVals() {
    const st = this.state || {};
    const step = st.step || 0;
    const t = !!st.tried;
    const sides = ["Left", "Right", "Both / pair", "Not sure"],
      conds = ["Any condition", "Checked only", "Best available"],
      replies = ["WhatsApp", "phone", "email"];
    const ok0 = !!st.make && !!(st.model || "").trim();
    const ok1 = !!(st.part || "").trim();
    const ok2 = !!(st.name || "").trim() && (st.phone || "").trim().length >= 7;
    const oks = [ok0, ok1, ok2];
    const v = {};
    ["make", "model", "year", "vin", "part", "pno", "notes", "name", "phone", "email", "city"].forEach((k) => {
      v[k] = st[k] || "";
      v["on_" + k] = (e) => this.setState({ [k]: e.target.value });
    });
    const bad = (cond, key, msg) => {
      v[key] = cond;
      v[key + "Msg"] = msg;
      v[key + "Bd"] = cond ? "#e5484d" : "transparent";
    };
    bad(t && step === 0 && !st.make, "eMake", "Pick a make");
    bad(t && step === 0 && !(st.model || "").trim(), "eModel", "Enter the model");
    bad(t && step === 1 && !ok1, "ePart", "Tell us which part you need");
    bad(t && step === 2 && !(st.name || "").trim(), "eName", "Enter your name");
    bad(t && step === 2 && (st.phone || "").trim().length < 7, "ePhone", "Enter a phone number we can reach");
    for (let k = 0; k < 3; k++) {
      const done = k < step,
        cur = k === step;
      v["s" + k] = cur;
      v["stb" + k] = done ? "#3fa34d" : cur ? "#2b6cc4" : "#f1f3f6";
      v["stc" + k] = done || cur ? "#ffffff" : "#5b6470";
      v["stl" + k] = done ? "#3fa34d" : "#e2e5ea";
    }
    const veh = [st.year, st.make, st.model].filter((x) => x && String(x).trim()).join(" ");
    const muted = "#aab2bd",
      ink = "#1b1f24";
    return {
      ...v,
      ...this.chipVals("sd", 4, st.sd ?? 3),
      ...this.chipVals("cd", 3, st.cd || 0),
      ...this.chipVals("rp", 3, st.rp || 0),
      ...this.chipVals("gt", 2, st.gt || 0),
      s3: step === 3,
      inForm: step < 3,
      canBack: step > 0 && step < 3,
      noBack: step === 0,
      nextLabel: step === 2 ? "Send request" : "Next",
      next: () => {
        if (oks[step]) this.setState({ step: step + 1, tried: false });
        else this.setState({ tried: true });
      },
      back: () => this.setState({ step: Math.max(0, step - 1), tried: false }),
      useGarage: () => this.setState({ make: "Toyota", model: "Hilux SR5", year: "2018" }),
      hasPhotos: !!st.photos,
      addPhotos: () => this.setState({ photos: true }),
      rmPhotos: () => this.setState({ photos: false }),
      again: () => this.setState({ step: 1, part: "", pno: "", notes: "", photos: false, tried: false }),
      sumVeh: veh || "Not added yet",
      sumVehC: veh ? ink : muted,
      sumPart: (st.part || "").trim() ? st.part + (st.pno ? " · " + st.pno : "") : "Not added yet",
      sumPartC: (st.part || "").trim() ? ink : muted,
      sumOpts: sides[st.sd ?? 3] + " · " + conds[st.cd || 0],
      sumOptsC: ink,
      sumWho: (st.name || "").trim() ? st.name + " · " + ["WhatsApp", "Phone", "Email"][st.rp || 0] : "Not added yet",
      sumWhoC: (st.name || "").trim() ? ink : muted,
      partLabel: (st.part || "part").toLowerCase(),
      vehLabel: veh || "vehicle",
      replyLabel: replies[st.rp || 0],
      cart: "0",
    };
  }
}

export default function RequestPartView() {
  const v = useDC(RequestPartLogic);
  return (
    <>
      <div style={{ width: "100%", background: "#f1f3f6" }}>
        <section aria-label="Request a part" style={{ padding: "16px 16px 0" }}>
          <div
            style={{
              position: "relative",
              borderRadius: "32px",
              overflow: "hidden",
              background: "#0f1216",
              paddingBottom: "130px",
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
                opacity: "0.5",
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
                padding: "36px 32px 0",
                color: "#ffffff",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
              }}
            >
              <nav
                aria-label="Breadcrumb"
                style={{ display: "flex", gap: "8px", fontSize: "14px", color: "rgba(255,255,255,0.7)" }}
              >
                <Link href="/" style={{ color: "rgba(255,255,255,0.85)", textDecoration: "none" }}>
                  Home
                </Link>
                <span>/</span>
                <span style={{ color: "#ffffff" }}>Request a part</span>
              </nav>{" "}
              <h1
                style={{
                  margin: "0",
                  fontSize: "clamp(40px, 5vw, 72px)",
                  lineHeight: "1",
                  fontWeight: "700",
                  letterSpacing: "-2px",
                }}
              >
                Can’t find it? We’ll find it.
              </h1>{" "}
              <p
                style={{
                  margin: "0",
                  fontSize: "18px",
                  lineHeight: "1.55",
                  color: "rgba(255,255,255,0.8)",
                  maxWidth: "600px",
                }}
              >
                Most of our stock is still on vehicles in the yard. Tell us what you need and we’ll reply with photos
                and a price.
              </p>{" "}
            </div>{" "}
          </div>{" "}
        </section>{" "}
        <section
          style={{
            position: "relative",
            zIndex: "5",
            maxWidth: "var(--page-max)",
            margin: "-90px auto 0",
            padding: "0 24px",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-start",
            gap: "24px",
          }}
        >
          <div
            style={{
              flex: "999 1 600px",
              minWidth: "0",
              background: "#ffffff",
              borderRadius: "32px",
              padding: "32px",
              boxShadow: "0 24px 64px rgba(15,18,22,0.10)",
              display: "flex",
              flexDirection: "column",
              gap: "28px",
            }}
          >
            {v.inForm ? (
              <>
                <div
                  style={{ display: "flex", alignItems: "center", gap: "4px", overflowX: "auto", paddingBottom: "4px" }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", flex: "1 1 auto", minWidth: "0" }}>
                    <span
                      style={{
                        width: "40px",
                        height: "40px",
                        borderRadius: "999px",
                        background: v.stb0,
                        color: v.stc0,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flex: "none",
                        transition: "background .2s",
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
                        <path d="M3 15l2-6h14l2 6v3H3z" />
                        <circle cx="7" cy="18" r="2" />
                        <circle cx="17" cy="18" r="2" />
                      </svg>
                    </span>{" "}
                    <span style={{ display: "flex", flexDirection: "column" }}>
                      <span style={{ fontSize: "12px", color: "#5b6470" }}>Step 1</span>
                      <span style={{ fontSize: "15px", fontWeight: "500", whiteSpace: "nowrap" }}>Vehicle</span>
                    </span>{" "}
                    <span
                      style={{
                        flex: "1",
                        height: "3px",
                        borderRadius: "999px",
                        background: v.stl0,
                        minWidth: "24px",
                        margin: "0 6px",
                        transition: "background .2s",
                      }}
                    />{" "}
                  </div>{" "}
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", flex: "1 1 auto", minWidth: "0" }}>
                    <span
                      style={{
                        width: "40px",
                        height: "40px",
                        borderRadius: "999px",
                        background: v.stb1,
                        color: v.stc1,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flex: "none",
                        transition: "background .2s",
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
                        <circle cx="12" cy="12" r="3" />
                        <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1" />
                      </svg>
                    </span>{" "}
                    <span style={{ display: "flex", flexDirection: "column" }}>
                      <span style={{ fontSize: "12px", color: "#5b6470" }}>Step 2</span>
                      <span style={{ fontSize: "15px", fontWeight: "500", whiteSpace: "nowrap" }}>Part</span>
                    </span>{" "}
                    <span
                      style={{
                        flex: "1",
                        height: "3px",
                        borderRadius: "999px",
                        background: v.stl1,
                        minWidth: "24px",
                        margin: "0 6px",
                        transition: "background .2s",
                      }}
                    />{" "}
                  </div>{" "}
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", flex: "0 1 auto", minWidth: "0" }}>
                    <span
                      style={{
                        width: "40px",
                        height: "40px",
                        borderRadius: "999px",
                        background: v.stb2,
                        color: v.stc2,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flex: "none",
                        transition: "background .2s",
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
                        <circle cx="12" cy="8" r="4" />
                        <path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
                      </svg>
                    </span>{" "}
                    <span style={{ display: "flex", flexDirection: "column" }}>
                      <span style={{ fontSize: "12px", color: "#5b6470" }}>Step 3</span>
                      <span style={{ fontSize: "15px", fontWeight: "500", whiteSpace: "nowrap" }}>Your details</span>
                    </span>{" "}
                  </div>
                </div>
              </>
            ) : null}{" "}
            {v.s0 ? (
              <>
                <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                  <div>
                    <h2 style={{ margin: "0", fontSize: "26px", fontWeight: "700", letterSpacing: "-0.5px" }}>
                      Which vehicle is it for?
                    </h2>
                    <p style={{ margin: "6px 0 0", fontSize: "15px", color: "#5b6470" }}>
                      The exact model and year help us find the right part.
                    </p>
                  </div>{" "}
                  <button
                    type="button"
                    className="obtn"
                    onClick={v.useGarage}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "14px",
                      padding: "12px 16px 12px 12px",
                      borderRadius: "20px",
                      border: "2px dashed #9fc3ef",
                      background: "#f3f7fd",
                      font: "inherit",
                      color: "#1b1f24",
                      textAlign: "left",
                      cursor: "pointer",
                    }}
                  >
                    <span
                      style={{
                        width: "88px",
                        height: "56px",
                        borderRadius: "14px",
                        background: "#ffffff",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flex: "none",
                      }}
                    >
                      <img src="/assets/vehicle-sand.svg" alt="" style={{ width: "78px" }} />
                    </span>{" "}
                    <span style={{ flex: "1", display: "flex", flexDirection: "column", gap: "2px" }}>
                      <span style={{ fontSize: "13px", color: "#5b6470" }}>From your garage</span>
                      <span style={{ fontWeight: "500" }}>2018 Toyota Hilux SR5</span>
                    </span>{" "}
                    <span style={{ fontSize: "14px", fontWeight: "500", color: "#2360b8" }}>Use this</span>{" "}
                  </button>{" "}
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                      gap: "12px",
                    }}
                  >
                    <div>
                      <label className="field" style={{ borderColor: v.eMakeBd }}>
                        Make
                        <select value={v.make ?? ""} onChange={v.on_make}>
                          <option value="">Select make</option>
                          <option>Toyota</option>
                          <option>Nissan</option>
                          <option>Mitsubishi</option>
                          <option>Isuzu</option>
                          <option>Ford</option>
                          <option>Land Rover</option>
                          <option>Other</option>
                        </select>
                      </label>
                      {v.eMake ? (
                        <>
                          <span
                            className="err"
                            style={{ color: "#c62f34", fontSize: "13px", marginTop: "6px", display: "block" }}
                          >
                            {v.eMakeMsg}
                          </span>
                        </>
                      ) : null}
                    </div>{" "}
                    <div>
                      <label className="field" style={{ borderColor: v.eModelBd }}>
                        Model
                        <input type="text" value={v.model ?? ""} onChange={v.on_model} placeholder="e.g. Hilux" />
                      </label>
                      {v.eModel ? (
                        <>
                          <span
                            className="err"
                            style={{ color: "#c62f34", fontSize: "13px", marginTop: "6px", display: "block" }}
                          >
                            {v.eModelMsg}
                          </span>
                        </>
                      ) : null}
                    </div>{" "}
                    <div>
                      <label className="field">
                        Year
                        <input type="text" value={v.year ?? ""} onChange={v.on_year} placeholder="e.g. 2018" />
                      </label>
                    </div>{" "}
                    <div>
                      <label className="field">
                        VIN / chassis no. (optional)
                        <input
                          type="text"
                          value={v.vin ?? ""}
                          onChange={v.on_vin}
                          placeholder="Helps us match exactly"
                        />
                      </label>
                    </div>{" "}
                  </div>{" "}
                </div>{" "}
              </>
            ) : null}{" "}
            {v.s1 ? (
              <>
                <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                  <div>
                    <h2 style={{ margin: "0", fontSize: "26px", fontWeight: "700", letterSpacing: "-0.5px" }}>
                      What part do you need?
                    </h2>
                    <p style={{ margin: "6px 0 0", fontSize: "15px", color: "#5b6470" }}>
                      Describe it in your own words. A photo of the old part helps a lot.
                    </p>
                  </div>{" "}
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                      gap: "12px",
                    }}
                  >
                    <div>
                      <label className="field" style={{ borderColor: v.ePartBd }}>
                        Part name
                        <input
                          type="text"
                          value={v.part ?? ""}
                          onChange={v.on_part}
                          placeholder="e.g. Headlight, turbo, tailgate"
                        />
                      </label>
                      {v.ePart ? (
                        <>
                          <span
                            className="err"
                            style={{ color: "#c62f34", fontSize: "13px", marginTop: "6px", display: "block" }}
                          >
                            {v.ePartMsg}
                          </span>
                        </>
                      ) : null}
                    </div>{" "}
                    <div>
                      <label className="field">
                        Part number (optional)
                        <input
                          type="text"
                          value={v.pno ?? ""}
                          onChange={v.on_pno}
                          placeholder="From the old part, if you have it"
                        />
                      </label>
                    </div>{" "}
                  </div>{" "}
                  <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                    <span style={{ fontSize: "14px", fontWeight: "500", color: "#5b6470" }}>Which side?</span>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                      <button
                        type="button"
                        className="chipb"
                        onClick={v.sd0}
                        style={{
                          height: "42px",
                          padding: "0 16px",
                          borderRadius: "999px",
                          border: `1px solid ${v.sdbd0 ?? ""}`,
                          background: v.sdbg0,
                          color: v.sdfg0,
                          font: "inherit",
                          fontSize: "14px",
                          fontWeight: "500",
                          cursor: "pointer",
                        }}
                      >
                        Left
                      </button>{" "}
                      <button
                        type="button"
                        className="chipb"
                        onClick={v.sd1}
                        style={{
                          height: "42px",
                          padding: "0 16px",
                          borderRadius: "999px",
                          border: `1px solid ${v.sdbd1 ?? ""}`,
                          background: v.sdbg1,
                          color: v.sdfg1,
                          font: "inherit",
                          fontSize: "14px",
                          fontWeight: "500",
                          cursor: "pointer",
                        }}
                      >
                        Right
                      </button>{" "}
                      <button
                        type="button"
                        className="chipb"
                        onClick={v.sd2}
                        style={{
                          height: "42px",
                          padding: "0 16px",
                          borderRadius: "999px",
                          border: `1px solid ${v.sdbd2 ?? ""}`,
                          background: v.sdbg2,
                          color: v.sdfg2,
                          font: "inherit",
                          fontSize: "14px",
                          fontWeight: "500",
                          cursor: "pointer",
                        }}
                      >
                        Both / pair
                      </button>{" "}
                      <button
                        type="button"
                        className="chipb"
                        onClick={v.sd3}
                        style={{
                          height: "42px",
                          padding: "0 16px",
                          borderRadius: "999px",
                          border: `1px solid ${v.sdbd3 ?? ""}`,
                          background: v.sdbg3,
                          color: v.sdfg3,
                          font: "inherit",
                          fontSize: "14px",
                          fontWeight: "500",
                          cursor: "pointer",
                        }}
                      >
                        Not sure
                      </button>
                    </div>
                  </div>{" "}
                  <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                    <span style={{ fontSize: "14px", fontWeight: "500", color: "#5b6470" }}>Condition</span>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                      <button
                        type="button"
                        className="chipb"
                        onClick={v.cd0}
                        style={{
                          height: "42px",
                          padding: "0 16px",
                          borderRadius: "999px",
                          border: `1px solid ${v.cdbd0 ?? ""}`,
                          background: v.cdbg0,
                          color: v.cdfg0,
                          font: "inherit",
                          fontSize: "14px",
                          fontWeight: "500",
                          cursor: "pointer",
                        }}
                      >
                        Any condition
                      </button>{" "}
                      <button
                        type="button"
                        className="chipb"
                        onClick={v.cd1}
                        style={{
                          height: "42px",
                          padding: "0 16px",
                          borderRadius: "999px",
                          border: `1px solid ${v.cdbd1 ?? ""}`,
                          background: v.cdbg1,
                          color: v.cdfg1,
                          font: "inherit",
                          fontSize: "14px",
                          fontWeight: "500",
                          cursor: "pointer",
                        }}
                      >
                        Checked only
                      </button>{" "}
                      <button
                        type="button"
                        className="chipb"
                        onClick={v.cd2}
                        style={{
                          height: "42px",
                          padding: "0 16px",
                          borderRadius: "999px",
                          border: `1px solid ${v.cdbd2 ?? ""}`,
                          background: v.cdbg2,
                          color: v.cdfg2,
                          font: "inherit",
                          fontSize: "14px",
                          fontWeight: "500",
                          cursor: "pointer",
                        }}
                      >
                        Best available
                      </button>
                    </div>
                  </div>{" "}
                  <label className="field">
                    Anything else we should know?
                    <textarea
                      rows="3"
                      placeholder="e.g. LED type, colour, damage on the old one"
                      value={v.notes ?? ""}
                      onChange={v.on_notes}
                    />
                  </label>{" "}
                  <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                    <span style={{ fontSize: "14px", fontWeight: "500", color: "#5b6470" }}>Photos (optional)</span>{" "}
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                      {v.hasPhotos ? (
                        <>
                          <span
                            style={{
                              position: "relative",
                              width: "96px",
                              height: "96px",
                              borderRadius: "18px",
                              background: "#e8eef8",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            <img src="/assets/part-headlight.svg" alt="Your photo 1" style={{ width: "80%" }} />
                            <button
                              type="button"
                              aria-label="Remove photo"
                              onClick={v.rmPhotos}
                              style={{
                                position: "absolute",
                                top: "-6px",
                                right: "-6px",
                                width: "26px",
                                height: "26px",
                                borderRadius: "999px",
                                border: "2px solid #ffffff",
                                background: "#1b1f24",
                                color: "#ffffff",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                cursor: "pointer",
                                padding: "0",
                              }}
                            >
                              <svg
                                width="12"
                                height="12"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="3"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                              >
                                <path d="M6 6l12 12M18 6L6 18" />
                              </svg>
                            </button>
                          </span>{" "}
                          <span
                            style={{
                              position: "relative",
                              width: "96px",
                              height: "96px",
                              borderRadius: "18px",
                              background: "#eef0f3",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            <img src="/assets/part-headlight-back.svg" alt="Your photo 2" style={{ width: "80%" }} />
                          </span>{" "}
                        </>
                      ) : null}{" "}
                      <button
                        type="button"
                        className="obtn"
                        onClick={v.addPhotos}
                        style={{
                          width: "96px",
                          height: "96px",
                          borderRadius: "18px",
                          border: "2px dashed #c9ced6",
                          background: "#ffffff",
                          color: "#5b6470",
                          font: "inherit",
                          fontSize: "13px",
                          fontWeight: "500",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: "6px",
                          cursor: "pointer",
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
                          <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
                          <circle cx="12" cy="13" r="3.5" />
                        </svg>
                        Add photo
                      </button>{" "}
                    </div>{" "}
                  </div>{" "}
                </div>{" "}
              </>
            ) : null}{" "}
            {v.s2 ? (
              <>
                <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                  <div>
                    <h2 style={{ margin: "0", fontSize: "26px", fontWeight: "700", letterSpacing: "-0.5px" }}>
                      Where should we reply?
                    </h2>
                    <p style={{ margin: "6px 0 0", fontSize: "15px", color: "#5b6470" }}>
                      We’ll send photos of the part and a price, usually within [X] hours.
                    </p>
                  </div>{" "}
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                      gap: "12px",
                    }}
                  >
                    <div>
                      <label className="field" style={{ borderColor: v.eNameBd }}>
                        Your name
                        <input type="text" value={v.name ?? ""} onChange={v.on_name} placeholder="" />
                      </label>
                      {v.eName ? (
                        <>
                          <span
                            className="err"
                            style={{ color: "#c62f34", fontSize: "13px", marginTop: "6px", display: "block" }}
                          >
                            {v.eNameMsg}
                          </span>
                        </>
                      ) : null}
                    </div>{" "}
                    <div>
                      <label className="field" style={{ borderColor: v.ePhoneBd }}>
                        Phone / WhatsApp
                        <input type="tel" value={v.phone ?? ""} onChange={v.on_phone} placeholder="" />
                      </label>
                      {v.ePhone ? (
                        <>
                          <span
                            className="err"
                            style={{ color: "#c62f34", fontSize: "13px", marginTop: "6px", display: "block" }}
                          >
                            {v.ePhoneMsg}
                          </span>
                        </>
                      ) : null}
                    </div>{" "}
                    <div>
                      <label className="field">
                        Email (optional)
                        <input type="email" value={v.email ?? ""} onChange={v.on_email} placeholder="" />
                      </label>
                    </div>{" "}
                    <div>
                      <label className="field">
                        City
                        <input type="text" value={v.city ?? ""} onChange={v.on_city} placeholder="For delivery cost" />
                      </label>
                    </div>{" "}
                  </div>{" "}
                  <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                    <span style={{ fontSize: "14px", fontWeight: "500", color: "#5b6470" }}>Reply by</span>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                      <button
                        type="button"
                        className="chipb"
                        onClick={v.rp0}
                        style={{
                          height: "42px",
                          padding: "0 16px",
                          borderRadius: "999px",
                          border: `1px solid ${v.rpbd0 ?? ""}`,
                          background: v.rpbg0,
                          color: v.rpfg0,
                          font: "inherit",
                          fontSize: "14px",
                          fontWeight: "500",
                          cursor: "pointer",
                        }}
                      >
                        WhatsApp
                      </button>{" "}
                      <button
                        type="button"
                        className="chipb"
                        onClick={v.rp1}
                        style={{
                          height: "42px",
                          padding: "0 16px",
                          borderRadius: "999px",
                          border: `1px solid ${v.rpbd1 ?? ""}`,
                          background: v.rpbg1,
                          color: v.rpfg1,
                          font: "inherit",
                          fontSize: "14px",
                          fontWeight: "500",
                          cursor: "pointer",
                        }}
                      >
                        Phone call
                      </button>{" "}
                      <button
                        type="button"
                        className="chipb"
                        onClick={v.rp2}
                        style={{
                          height: "42px",
                          padding: "0 16px",
                          borderRadius: "999px",
                          border: `1px solid ${v.rpbd2 ?? ""}`,
                          background: v.rpbg2,
                          color: v.rpfg2,
                          font: "inherit",
                          fontSize: "14px",
                          fontWeight: "500",
                          cursor: "pointer",
                        }}
                      >
                        Email
                      </button>
                    </div>
                  </div>{" "}
                  <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                    <span style={{ fontSize: "14px", fontWeight: "500", color: "#5b6470" }}>How will you get it?</span>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                      <button
                        type="button"
                        className="chipb"
                        onClick={v.gt0}
                        style={{
                          height: "42px",
                          padding: "0 16px",
                          borderRadius: "999px",
                          border: `1px solid ${v.gtbd0 ?? ""}`,
                          background: v.gtbg0,
                          color: v.gtfg0,
                          font: "inherit",
                          fontSize: "14px",
                          fontWeight: "500",
                          cursor: "pointer",
                        }}
                      >
                        Deliver to me
                      </button>{" "}
                      <button
                        type="button"
                        className="chipb"
                        onClick={v.gt1}
                        style={{
                          height: "42px",
                          padding: "0 16px",
                          borderRadius: "999px",
                          border: `1px solid ${v.gtbd1 ?? ""}`,
                          background: v.gtbg1,
                          color: v.gtfg1,
                          font: "inherit",
                          fontSize: "14px",
                          fontWeight: "500",
                          cursor: "pointer",
                        }}
                      >
                        Collect from yard
                      </button>
                    </div>
                  </div>{" "}
                </div>{" "}
              </>
            ) : null}{" "}
            {v.s3 ? (
              <>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "14px",
                    textAlign: "center",
                    padding: "24px 0",
                  }}
                >
                  <span
                    style={{
                      width: "96px",
                      height: "96px",
                      borderRadius: "999px",
                      background: "#e9f5eb",
                      color: "#3fa34d",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <svg
                      width="44"
                      height="44"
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
                  <span
                    style={{
                      padding: "6px 14px",
                      borderRadius: "999px",
                      background: "#f1f3f6",
                      fontSize: "14px",
                      fontWeight: "500",
                    }}
                  >
                    Request #REQ-2041
                  </span>{" "}
                  <h2 style={{ margin: "0", fontSize: "32px", fontWeight: "700", letterSpacing: "-1px" }}>
                    Request sent!
                  </h2>{" "}
                  <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.55", color: "#5b6470", maxWidth: "460px" }}>
                    {"We’re checking the yard for a "}
                    <b style={{ fontWeight: "500", color: "#1b1f24" }}>{v.partLabel}</b>
                    {" for your "}
                    <b style={{ fontWeight: "500", color: "#1b1f24" }}>{v.vehLabel}</b>
                    {`. We’ll reply by ${v.replyLabel ?? ""} within [X] hours with photos and a price.`}
                  </p>{" "}
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      justifyContent: "center",
                      gap: "10px",
                      marginTop: "8px",
                    }}
                  >
                    <Link
                      href="/contact"
                      style={{
                        height: "52px",
                        padding: "0 22px",
                        borderRadius: "999px",
                        background: "#3fa34d",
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
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z" />
                      </svg>
                      Chat on WhatsApp
                    </Link>{" "}
                    <button
                      type="button"
                      className="obtn"
                      onClick={v.again}
                      style={{
                        height: "52px",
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
                      Request another part
                    </button>{" "}
                    <Link
                      href="/shop"
                      style={{
                        height: "52px",
                        padding: "0 22px",
                        borderRadius: "999px",
                        color: "#2360b8",
                        textDecoration: "none",
                        fontWeight: "500",
                        display: "inline-flex",
                        alignItems: "center",
                      }}
                    >
                      Keep shopping
                    </Link>{" "}
                  </div>{" "}
                </div>{" "}
              </>
            ) : null}{" "}
            {v.inForm ? (
              <>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "12px",
                    paddingTop: "20px",
                    borderTop: "1px solid #e2e5ea",
                  }}
                >
                  {v.canBack ? (
                    <>
                      <button
                        type="button"
                        className="obtn"
                        onClick={v.back}
                        style={{
                          height: "56px",
                          padding: "0 24px",
                          borderRadius: "999px",
                          border: "1px solid #c9ced6",
                          background: "#ffffff",
                          color: "#1b1f24",
                          font: "inherit",
                          fontSize: "16px",
                          fontWeight: "500",
                          cursor: "pointer",
                        }}
                      >
                        Back
                      </button>
                    </>
                  ) : null}{" "}
                  {v.noBack ? (
                    <>
                      <span />
                    </>
                  ) : null}{" "}
                  <button
                    type="button"
                    onClick={v.next}
                    style={{
                      height: "56px",
                      padding: "0 28px",
                      borderRadius: "999px",
                      border: "0",
                      background: "#2b6cc4",
                      color: "#ffffff",
                      font: "inherit",
                      fontSize: "16px",
                      fontWeight: "500",
                      cursor: "pointer",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "10px",
                    }}
                  >
                    {v.nextLabel}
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
                </div>{" "}
              </>
            ) : null}{" "}
          </div>{" "}
          <aside style={{ flex: "1 1 320px", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px" }}>
            <div
              style={{
                background: "#ffffff",
                borderRadius: "28px",
                padding: "24px",
                boxShadow: "0 24px 64px rgba(15,18,22,0.10)",
              }}
            >
              <h3 style={{ margin: "0 0 6px", fontSize: "18px", fontWeight: "700" }}>Your request</h3>{" "}
              <div style={{ display: "flex", gap: "12px", padding: "12px 0", borderBottom: "1px solid #e2e5ea" }}>
                <span
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "12px",
                    background: "#f1f3f6",
                    color: "#2360b8",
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
                    <path d="M3 15l2-6h14l2 6v3H3z" />
                    <circle cx="7" cy="18" r="2" />
                    <circle cx="17" cy="18" r="2" />
                  </svg>
                </span>
                <span style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                  <span style={{ fontSize: "13px", color: "#5b6470" }}>Vehicle</span>
                  <span style={{ fontSize: "15px", fontWeight: "500", color: v.sumVehC }}>{v.sumVeh}</span>
                </span>
              </div>{" "}
              <div style={{ display: "flex", gap: "12px", padding: "12px 0", borderBottom: "1px solid #e2e5ea" }}>
                <span
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "12px",
                    background: "#f1f3f6",
                    color: "#2360b8",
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
                    <circle cx="12" cy="12" r="3" />
                    <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1" />
                  </svg>
                </span>
                <span style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                  <span style={{ fontSize: "13px", color: "#5b6470" }}>Part</span>
                  <span style={{ fontSize: "15px", fontWeight: "500", color: v.sumPartC }}>{v.sumPart}</span>
                </span>
              </div>{" "}
              <div style={{ display: "flex", gap: "12px", padding: "12px 0", borderBottom: "1px solid #e2e5ea" }}>
                <span
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "12px",
                    background: "#f1f3f6",
                    color: "#2360b8",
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
                    <path d="M3 12V4h8l10 10-8 8z" />
                    <circle cx="7.5" cy="7.5" r="1.5" />
                  </svg>
                </span>
                <span style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                  <span style={{ fontSize: "13px", color: "#5b6470" }}>Side · Condition</span>
                  <span style={{ fontSize: "15px", fontWeight: "500", color: v.sumOptsC }}>{v.sumOpts}</span>
                </span>
              </div>{" "}
              <div style={{ display: "flex", gap: "12px", padding: "12px 0", borderBottom: "1px solid #e2e5ea" }}>
                <span
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "12px",
                    background: "#f1f3f6",
                    color: "#2360b8",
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
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
                  </svg>
                </span>
                <span style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                  <span style={{ fontSize: "13px", color: "#5b6470" }}>Reply to</span>
                  <span style={{ fontSize: "15px", fontWeight: "500", color: v.sumWhoC }}>{v.sumWho}</span>
                </span>
              </div>{" "}
              <p style={{ margin: "12px 0 0", fontSize: "13px", color: "#5b6470" }}>
                Free, no obligation. You only pay if you decide to buy.
              </p>{" "}
            </div>{" "}
            <Link
              href="/contact"
              style={{
                borderRadius: "28px",
                background: "#0f1216",
                color: "#ffffff",
                textDecoration: "none",
                padding: "22px",
                display: "flex",
                gap: "14px",
                alignItems: "center",
              }}
            >
              <span
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "16px",
                  background: "#3fa34d",
                  color: "#1b1f24",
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
                  <path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z" />
                </svg>
              </span>{" "}
              <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                <span style={{ fontWeight: "500" }}>Quicker on WhatsApp</span>
                <span style={{ fontSize: "14px", color: "#aab2bd" }}>Send a photo of the old part to [PHONE]</span>
              </span>{" "}
            </Link>{" "}
            <div
              style={{
                background: "#ffffff",
                borderRadius: "28px",
                padding: "24px",
                display: "flex",
                flexDirection: "column",
                gap: "14px",
              }}
            >
              <h3 style={{ margin: "0", fontSize: "18px", fontWeight: "700" }}>What happens next</h3>{" "}
              <div style={{ display: "flex", gap: "12px", fontSize: "15px" }}>
                <span
                  style={{
                    width: "28px",
                    height: "28px",
                    borderRadius: "999px",
                    background: "#dbe7f7",
                    color: "#2360b8",
                    fontWeight: "700",
                    fontSize: "13px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flex: "none",
                  }}
                >
                  1
                </span>
                <span>We check the vehicles in our yard.</span>
              </div>{" "}
              <div style={{ display: "flex", gap: "12px", fontSize: "15px" }}>
                <span
                  style={{
                    width: "28px",
                    height: "28px",
                    borderRadius: "999px",
                    background: "#dbe7f7",
                    color: "#2360b8",
                    fontWeight: "700",
                    fontSize: "13px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flex: "none",
                  }}
                >
                  2
                </span>
                <span>You get real photos and a price.</span>
              </div>{" "}
              <div style={{ display: "flex", gap: "12px", fontSize: "15px" }}>
                <span
                  style={{
                    width: "28px",
                    height: "28px",
                    borderRadius: "999px",
                    background: "#dbe7f7",
                    color: "#2360b8",
                    fontWeight: "700",
                    fontSize: "13px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flex: "none",
                  }}
                >
                  3
                </span>
                <span>Say yes, and we deliver or hold it for collection.</span>
              </div>{" "}
            </div>{" "}
          </aside>{" "}
        </section>{" "}
        <SiteFooter />
      </div>{" "}
    </>
  );
}
