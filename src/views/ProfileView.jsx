"use client";
// Generated from overland4x4-prototype/profile.html — same markup, styles and behaviour as the prototype.
import Link from "next/link";
import SiteFooter from "@/components/layout/SiteFooter";
import { DCLogic, useDC } from "@/proto/runtime";

class ProfileLogic extends DCLogic {
  constructor(props) {
    super(props);
    this.state = {
      edit: false,
      saved: false,
      d: { name: "Ali Khan", phone: "[PHONE]", email: "ali@example.com", city: "[CITY]" },
      draft: null,
      car2: true,
      t: [true, true, false],
      google: true,
      cart: 0,
    };
  }
  renderVals() {
    const st = this.state || {};
    const d = st.edit ? st.draft || st.d : st.d;
    const v = {};
    ["name", "phone", "email", "city"].forEach((k) => {
      v[k] = d[k];
      v["on_" + k] = (e) =>
        this.setState({ draft: Object.assign({}, this.state.draft || this.state.d, { [k]: e.target.value }) });
    });
    const t = st.t || [true, true, false];
    for (let k = 0; k < 3; k++) {
      v["tg" + k] = () => {
        const n = t.slice();
        n[k] = !n[k];
        this.setState({ t: n });
      };
      v["tgb" + k] = t[k] ? "#2b6cc4" : "#c9ced6";
      v["tgx" + k] = t[k] ? "23px" : "3px";
    }
    return {
      ...v,
      viewMode: !st.edit,
      editMode: !!st.edit,
      saved: !st.edit && !!st.saved,
      startEdit: () => this.setState({ edit: true, draft: Object.assign({}, st.d), saved: false }),
      saveEdit: () => this.setState({ edit: false, d: Object.assign({}, st.draft || st.d), saved: true }),
      cancelEdit: () => this.setState({ edit: false, draft: null }),
      car2: !!st.car2,
      carCount: String(st.car2 ? 2 : 1),
      addCar: () => this.setState({ car2: true }),
      rmCar: () => this.setState({ car2: false }),
      gText: st.google ? "Linked · ali@example.com" : "Not linked",
      gBtn: st.google ? "Unlink" : "Link",
      gToggle: () => this.setState({ google: !st.google }),
      cart: "0",
    };
  }
}

export default function ProfileView() {
  const v = useDC(ProfileLogic);
  return (
    <>
      <div style={{ width: "100%", background: "#f1f3f6" }}>
        <section aria-label="My profile" style={{ padding: "16px 16px 0" }}>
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
                  <span style={{ color: "#ffffff" }}>My profile</span>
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
                  Hi, Ali
                </h1>{" "}
                <p style={{ margin: "0", fontSize: "16px", color: "rgba(255,255,255,0.75)" }}>
                  Manage your details, garage and orders.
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
            <Link
              href="/profile"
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
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
              </svg>
              My profile
            </Link>{" "}
            <Link href="/orders" className="anav" style={{}}>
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
          <div style={{ flex: "999 1 600px", minWidth: "0", display: "flex", flexDirection: "column", gap: "20px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
              <Link
                href="/orders"
                className="lift"
                style={{
                  flex: "1 1 160px",
                  background: "#ffffff",
                  borderRadius: "24px",
                  padding: "20px",
                  textDecoration: "none",
                  color: "#1b1f24",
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
                    <path d="M3 7l9-4 9 4v10l-9 4-9-4z" />
                    <path d="M3 7l9 4 9-4M12 11v10" />
                  </svg>
                </span>
                <span style={{ fontSize: "30px", fontWeight: "700", letterSpacing: "-1px" }}>3</span>
                <span style={{ fontSize: "14px", color: "#5b6470" }}>Orders</span>
              </Link>{" "}
              <Link
                href="/orders"
                className="lift"
                style={{
                  flex: "1 1 160px",
                  background: "#ffffff",
                  borderRadius: "24px",
                  padding: "20px",
                  textDecoration: "none",
                  color: "#1b1f24",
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
                    <path d="M3 6h11v10H3zM14 10h4l3 3v3h-7" />
                    <circle cx="7" cy="18" r="2" />
                    <circle cx="17" cy="18" r="2" />
                  </svg>
                </span>
                <span style={{ fontSize: "30px", fontWeight: "700", letterSpacing: "-1px" }}>1</span>
                <span style={{ fontSize: "14px", color: "#5b6470" }}>On the way</span>
              </Link>{" "}
              <a
                href="#garage"
                className="lift"
                style={{
                  flex: "1 1 160px",
                  background: "#ffffff",
                  borderRadius: "24px",
                  padding: "20px",
                  textDecoration: "none",
                  color: "#1b1f24",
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
                    <path d="M3 15l2-6h14l2 6v3H3z" />
                    <circle cx="7" cy="18" r="2" />
                    <circle cx="17" cy="18" r="2" />
                  </svg>
                </span>
                <span style={{ fontSize: "30px", fontWeight: "700", letterSpacing: "-1px" }}>{v.carCount}</span>
                <span style={{ fontSize: "14px", color: "#5b6470" }}>Vehicles</span>
              </a>{" "}
              <a
                href="#"
                className="lift"
                style={{
                  flex: "1 1 160px",
                  background: "#ffffff",
                  borderRadius: "24px",
                  padding: "20px",
                  textDecoration: "none",
                  color: "#1b1f24",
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
                    <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
                  </svg>
                </span>
                <span style={{ fontSize: "30px", fontWeight: "700", letterSpacing: "-1px" }}>2</span>
                <span style={{ fontSize: "14px", color: "#5b6470" }}>Saved parts</span>
              </a>
            </div>{" "}
            <section
              style={{
                background: "#ffffff",
                borderRadius: "28px",
                padding: "28px",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
                <h2 style={{ margin: "0", fontSize: "22px", fontWeight: "700" }}>Personal details</h2>{" "}
                {v.viewMode ? (
                  <>
                    <button
                      type="button"
                      className="obtn"
                      onClick={v.startEdit}
                      style={{
                        height: "44px",
                        padding: "0 18px",
                        borderRadius: "999px",
                        border: "1px solid #c9ced6",
                        background: "#ffffff",
                        color: "#1b1f24",
                        font: "inherit",
                        fontWeight: "500",
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        cursor: "pointer",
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
                        <path d="M4 20h4L19 9l-4-4L4 16z" />
                      </svg>
                      Edit
                    </button>
                  </>
                ) : null}{" "}
                {v.saved ? (
                  <>
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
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
                      Saved
                    </span>
                  </>
                ) : null}{" "}
              </div>{" "}
              <div
                style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "20px" }}
              >
                <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  {v.viewMode ? (
                    <>
                      <span style={{ fontSize: "13px", color: "#5b6470" }}>Full name</span>
                      <span style={{ fontSize: "17px", fontWeight: "500" }}>{v.name}</span>
                    </>
                  ) : null}{" "}
                  {v.editMode ? (
                    <>
                      <label className="field">
                        Full name
                        <input type="text" value={v.name ?? ""} onChange={v.on_name} />
                      </label>
                    </>
                  ) : null}{" "}
                </div>{" "}
                <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  {v.viewMode ? (
                    <>
                      <span style={{ fontSize: "13px", color: "#5b6470" }}>Phone / WhatsApp</span>
                      <span style={{ fontSize: "17px", fontWeight: "500" }}>{v.phone}</span>
                    </>
                  ) : null}{" "}
                  {v.editMode ? (
                    <>
                      <label className="field">
                        Phone / WhatsApp
                        <input type="tel" value={v.phone ?? ""} onChange={v.on_phone} />
                      </label>
                    </>
                  ) : null}{" "}
                </div>{" "}
                <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  {v.viewMode ? (
                    <>
                      <span style={{ fontSize: "13px", color: "#5b6470" }}>Email</span>
                      <span style={{ fontSize: "17px", fontWeight: "500" }}>{v.email}</span>
                    </>
                  ) : null}{" "}
                  {v.editMode ? (
                    <>
                      <label className="field">
                        Email
                        <input type="email" value={v.email ?? ""} onChange={v.on_email} />
                      </label>
                    </>
                  ) : null}{" "}
                </div>{" "}
                <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  {v.viewMode ? (
                    <>
                      <span style={{ fontSize: "13px", color: "#5b6470" }}>City</span>
                      <span style={{ fontSize: "17px", fontWeight: "500" }}>{v.city}</span>
                    </>
                  ) : null}{" "}
                  {v.editMode ? (
                    <>
                      <label className="field">
                        City
                        <input type="text" value={v.city ?? ""} onChange={v.on_city} />
                      </label>
                    </>
                  ) : null}{" "}
                </div>{" "}
              </div>{" "}
              {v.editMode ? (
                <>
                  <div style={{ display: "flex", gap: "10px" }}>
                    <button
                      type="button"
                      onClick={v.saveEdit}
                      style={{
                        height: "48px",
                        padding: "0 24px",
                        borderRadius: "999px",
                        border: "0",
                        background: "#2b6cc4",
                        color: "#ffffff",
                        font: "inherit",
                        fontWeight: "500",
                        cursor: "pointer",
                      }}
                    >
                      Save changes
                    </button>{" "}
                    <button
                      type="button"
                      className="obtn"
                      onClick={v.cancelEdit}
                      style={{
                        height: "48px",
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
                      Cancel
                    </button>{" "}
                  </div>{" "}
                </>
              ) : null}{" "}
            </section>{" "}
            <section
              id="garage"
              style={{
                background: "#ffffff",
                borderRadius: "28px",
                padding: "28px",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
                <h2 style={{ margin: "0", fontSize: "22px", fontWeight: "700" }}>My garage</h2>
                <button
                  type="button"
                  className="obtn"
                  onClick={v.addCar}
                  style={{
                    height: "44px",
                    padding: "0 18px",
                    borderRadius: "999px",
                    border: "1px solid #c9ced6",
                    background: "#ffffff",
                    color: "#1b1f24",
                    font: "inherit",
                    fontWeight: "500",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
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
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                  Add vehicle
                </button>
              </div>{" "}
              <div
                style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "14px" }}
              >
                <div
                  style={{
                    borderRadius: "22px",
                    border: "2px solid #2b6cc4",
                    background: "#f3f7fd",
                    padding: "16px",
                    display: "flex",
                    gap: "14px",
                    alignItems: "center",
                  }}
                >
                  <span
                    style={{
                      width: "112px",
                      height: "72px",
                      borderRadius: "16px",
                      background: "#ffffff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flex: "none",
                    }}
                  >
                    <img src="/assets/vehicle-sand.svg" alt="" style={{ width: "100px" }} />
                  </span>{" "}
                  <span style={{ flex: "1", display: "flex", flexDirection: "column", gap: "4px" }}>
                    <span
                      style={{
                        alignSelf: "flex-start",
                        padding: "2px 10px",
                        borderRadius: "999px",
                        background: "#2b6cc4",
                        color: "#ffffff",
                        fontSize: "12px",
                        fontWeight: "500",
                      }}
                    >
                      Default
                    </span>
                    <span style={{ fontSize: "17px", fontWeight: "500" }}>2018 Toyota Hilux SR5</span>
                    <Link href="/shop" style={{ fontSize: "14px", fontWeight: "500" }}>
                      Shop parts for this →
                    </Link>
                  </span>{" "}
                </div>{" "}
                {v.car2 ? (
                  <>
                    <div
                      style={{
                        borderRadius: "22px",
                        border: "1px solid #e2e5ea",
                        padding: "16px",
                        display: "flex",
                        gap: "14px",
                        alignItems: "center",
                      }}
                    >
                      <span
                        style={{
                          width: "112px",
                          height: "72px",
                          borderRadius: "16px",
                          background: "#f1f3f6",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flex: "none",
                        }}
                      >
                        <img src="/assets/vehicle-red.svg" alt="" style={{ width: "100px" }} />
                      </span>{" "}
                      <span style={{ flex: "1", display: "flex", flexDirection: "column", gap: "4px" }}>
                        <span style={{ fontSize: "17px", fontWeight: "500" }}>2012 Nissan Patrol Y61</span>
                        <Link href="/shop" style={{ fontSize: "14px", fontWeight: "500" }}>
                          Shop parts for this →
                        </Link>
                        <button
                          type="button"
                          onClick={v.rmCar}
                          style={{
                            alignSelf: "flex-start",
                            border: "0",
                            background: "none",
                            padding: "4px 0",
                            font: "inherit",
                            fontSize: "13px",
                            color: "#c62f34",
                            cursor: "pointer",
                          }}
                        >
                          Remove
                        </button>
                      </span>{" "}
                    </div>{" "}
                  </>
                ) : null}{" "}
              </div>{" "}
            </section>{" "}
            <section
              id="addresses"
              style={{
                background: "#ffffff",
                borderRadius: "28px",
                padding: "28px",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
                <h2 style={{ margin: "0", fontSize: "22px", fontWeight: "700" }}>Addresses</h2>
                <button
                  type="button"
                  className="obtn"
                  style={{
                    height: "44px",
                    padding: "0 18px",
                    borderRadius: "999px",
                    border: "1px solid #c9ced6",
                    background: "#ffffff",
                    color: "#1b1f24",
                    font: "inherit",
                    fontWeight: "500",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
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
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                  Add address
                </button>
              </div>{" "}
              <div
                style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "14px" }}
              >
                <div
                  style={{
                    borderRadius: "22px",
                    border: "1px solid #e2e5ea",
                    padding: "18px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px",
                  }}
                >
                  <span style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ fontWeight: "500" }}>Home</span>
                    <span
                      style={{
                        padding: "2px 10px",
                        borderRadius: "999px",
                        background: "#f1f3f6",
                        fontSize: "12px",
                        fontWeight: "500",
                      }}
                    >
                      Default delivery
                    </span>
                  </span>
                  <span style={{ fontSize: "15px", lineHeight: "1.5", color: "#3a3f47" }}>
                    [STREET ADDRESS]
                    <br />
                    [CITY], [POSTCODE]
                  </span>
                  <a href="#" style={{ fontSize: "14px", fontWeight: "500" }}>
                    Edit
                  </a>
                </div>{" "}
                <div
                  style={{
                    borderRadius: "22px",
                    border: "1px solid #e2e5ea",
                    padding: "18px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px",
                  }}
                >
                  <span style={{ fontWeight: "500" }}>Work</span>
                  <span style={{ fontSize: "15px", lineHeight: "1.5", color: "#3a3f47" }}>
                    [STREET ADDRESS]
                    <br />
                    [CITY], [POSTCODE]
                  </span>
                  <a href="#" style={{ fontSize: "14px", fontWeight: "500" }}>
                    Edit
                  </a>
                </div>{" "}
              </div>{" "}
            </section>{" "}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
              <section style={{ flex: "1 1 340px", background: "#ffffff", borderRadius: "28px", padding: "28px" }}>
                <h2
                  style={{
                    margin: "0",
                    fontSize: "22px",
                    fontWeight: "700",
                    marginBottom: "4px",
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                  }}
                >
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
                    <path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z" />
                    <path d="M10 20a2 2 0 0 0 4 0" />
                  </svg>
                  Notifications
                </h2>{" "}
                <button
                  type="button"
                  onClick={v.tg1}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "14px",
                    padding: "14px 0",
                    border: "0",
                    borderBottom: "1px solid #e2e5ea",
                    background: "transparent",
                    font: "inherit",
                    color: "#1b1f24",
                    textAlign: "left",
                    cursor: "pointer",
                    width: "100%",
                  }}
                >
                  <span style={{ flex: "1", display: "flex", flexDirection: "column", gap: "2px" }}>
                    <span style={{ fontWeight: "500" }}>New stock for my vehicles</span>
                    <span style={{ fontSize: "14px", color: "#5b6470" }}>When parts for your garage arrive</span>
                  </span>{" "}
                  <span
                    className="tog"
                    style={{
                      width: "48px",
                      height: "28px",
                      borderRadius: "999px",
                      background: v.tgb1,
                      position: "relative",
                      flex: "none",
                    }}
                  >
                    <span
                      style={{
                        position: "absolute",
                        top: "3px",
                        left: v.tgx1,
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
                <button
                  type="button"
                  onClick={v.tg2}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "14px",
                    padding: "14px 0",
                    border: "0",
                    borderBottom: "1px solid #e2e5ea",
                    background: "transparent",
                    font: "inherit",
                    color: "#1b1f24",
                    textAlign: "left",
                    cursor: "pointer",
                    width: "100%",
                  }}
                >
                  <span style={{ flex: "1", display: "flex", flexDirection: "column", gap: "2px" }}>
                    <span style={{ fontWeight: "500" }}>Deals by email</span>
                    <span style={{ fontSize: "14px", color: "#5b6470" }}>Monthly offers, easy to unsubscribe</span>
                  </span>{" "}
                  <span
                    className="tog"
                    style={{
                      width: "48px",
                      height: "28px",
                      borderRadius: "999px",
                      background: v.tgb2,
                      position: "relative",
                      flex: "none",
                    }}
                  >
                    <span
                      style={{
                        position: "absolute",
                        top: "3px",
                        left: v.tgx2,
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
              </section>{" "}
              <section
                style={{
                  flex: "1 1 340px",
                  background: "#ffffff",
                  borderRadius: "28px",
                  padding: "28px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                <h2
                  style={{
                    margin: "0",
                    fontSize: "22px",
                    fontWeight: "700",
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                  }}
                >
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
                    <rect x="5" y="11" width="14" height="10" rx="2" />
                    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                  </svg>
                  {"Login & security"}
                </h2>{" "}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "12px 0",
                    borderBottom: "1px solid #e2e5ea",
                  }}
                >
                  <span>
                    <span style={{ display: "block", fontWeight: "500" }}>Password</span>
                    <span style={{ fontSize: "14px", color: "#5b6470" }}>Last changed [DATE]</span>
                  </span>
                  <button
                    type="button"
                    className="obtn"
                    style={{
                      height: "40px",
                      padding: "0 16px",
                      borderRadius: "999px",
                      border: "1px solid #c9ced6",
                      background: "#ffffff",
                      font: "inherit",
                      fontWeight: "500",
                      cursor: "pointer",
                    }}
                  >
                    Change
                  </button>
                </div>{" "}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "12px 0",
                    borderBottom: "1px solid #e2e5ea",
                  }}
                >
                  <span>
                    <span style={{ display: "block", fontWeight: "500" }}>Google account</span>
                    <span style={{ fontSize: "14px", color: "#5b6470" }}>{v.gText}</span>
                  </span>
                  <button
                    type="button"
                    className="obtn"
                    onClick={v.gToggle}
                    style={{
                      height: "40px",
                      padding: "0 16px",
                      borderRadius: "999px",
                      border: "1px solid #c9ced6",
                      background: "#ffffff",
                      font: "inherit",
                      fontWeight: "500",
                      cursor: "pointer",
                    }}
                  >
                    {v.gBtn}
                  </button>
                </div>{" "}
                <Link
                  href="/login"
                  style={{
                    alignSelf: "flex-start",
                    marginTop: "4px",
                    fontSize: "14px",
                    fontWeight: "500",
                    color: "#c62f34",
                  }}
                >
                  Delete account
                </Link>{" "}
              </section>{" "}
            </div>{" "}
          </div>{" "}
        </section>{" "}
        <SiteFooter />
      </div>{" "}
    </>
  );
}
