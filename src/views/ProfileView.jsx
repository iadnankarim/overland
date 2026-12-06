"use client";
// Generated from overland4x4-prototype/profile.html — same markup, styles and behaviour as the prototype.
import Link from "next/link";
import SiteFooter from "@/components/layout/SiteFooter";
import HeaderSearch from "@/components/layout/HeaderSearch";
import { MAKE_LOGO_PATHS } from "@/components/home/make-logo-paths";
import { DCLogic, useDC } from "@/proto/runtime";

class ProfileLogic extends DCLogic {
  constructor(props) {
    super(props);
    this.state = {
      edit: false,
      saved: false,
      d: { name: "Ali Khan", phone: "0491 570 156", email: "ali@example.com", city: "Brisbane" },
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
            className="page-hero is-account"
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
                <HeaderSearch />{" "}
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
            className="acct-menu"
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
                className="stat-card"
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
                <span className="stat-num">3</span>
                <span className="stat-label">Orders</span>
              </Link>{" "}
              <Link
                href="/orders"
                className="stat-card"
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
                <span className="stat-num">1</span>
                <span className="stat-label">On the way</span>
              </Link>{" "}
              <a
                href="#garage"
                className="stat-card"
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
                <span className="stat-num">{v.carCount}</span>
                <span className="stat-label">Vehicles</span>
              </a>{" "}
              <a
                href="#"
                className="stat-card"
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
                <span className="stat-num">2</span>
                <span className="stat-label">Saved parts</span>
              </a>
            </div>{" "}
            <section className="ac" aria-labelledby="ac-details">
              <header className="ac-head">
                <div>
                  <h2 id="ac-details">Personal details</h2>
                  <p>Used for your orders and pickup.</p>
                </div>
                {v.saved ? (
                  <span className="ac-saved" role="status">
                    Changes saved
                  </span>
                ) : null}
                {!v.editMode ? (
                  <button type="button" className="ac-btn" onClick={v.startEdit}>
                    Edit
                  </button>
                ) : null}
              </header>
              <div className="ac-fields">
                {[
                  { key: "name", label: "Full name", type: "text" },
                  { key: "phone", label: "Phone", type: "tel" },
                  { key: "email", label: "Email", type: "email" },
                  { key: "city", label: "City", type: "text" },
                ].map((field) => (
                  <label key={field.key} className="ac-field">
                    <span>{field.label}</span>
                    {v.editMode ? (
                      <input type={field.type} value={v[field.key] ?? ""} onChange={v["on_" + field.key]} />
                    ) : (
                      <strong>{v[field.key]}</strong>
                    )}
                  </label>
                ))}
              </div>
              {v.editMode ? (
                <footer className="ac-foot">
                  <button type="button" className="ac-btn" onClick={v.cancelEdit}>
                    Cancel
                  </button>
                  <button type="button" className="ac-btn is-primary" onClick={v.saveEdit}>
                    Save changes
                  </button>
                </footer>
              ) : null}
            </section>
            <section id="garage" className="ac" aria-labelledby="ac-garage">
              <header className="ac-head">
                <div>
                  <h2 id="ac-garage">My garage</h2>
                  <p>We show parts that fit these vehicles.</p>
                </div>
                <button type="button" className="ac-btn" onClick={v.addCar}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  Add vehicle
                </button>
              </header>
              <ul className="ac-list">
                <li className="ac-row">
                  <span className="ac-mark" aria-hidden="true">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                      <path d={MAKE_LOGO_PATHS.toyota} />
                    </svg>
                  </span>
                  <div className="ac-main">
                    <strong>
                      2018 Toyota Hilux SR5 <em>Default</em>
                    </strong>
                    <span>2.8L diesel · Automatic</span>
                  </div>
                  <div className="ac-actions">
                    <Link href="/shop" className="ac-link">
                      Shop parts
                    </Link>
                  </div>
                </li>
                {v.car2 !== false ? (
                  <li className="ac-row">
                    <span className="ac-mark" aria-hidden="true">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                        <path d={MAKE_LOGO_PATHS.nissan} />
                      </svg>
                    </span>
                    <div className="ac-main">
                      <strong>2012 Nissan Patrol Y61</strong>
                      <span>Saved vehicle</span>
                    </div>
                    <div className="ac-actions">
                      <Link href="/shop" className="ac-link">
                        Shop parts
                      </Link>
                      <button type="button" className="ac-link is-quiet" onClick={v.rmCar}>
                        Remove
                      </button>
                    </div>
                  </li>
                ) : null}
              </ul>
            </section>
            <section id="addresses" className="ac" aria-labelledby="ac-addresses">
              <header className="ac-head">
                <div>
                  <h2 id="ac-addresses">Addresses</h2>
                  <p>Where we deliver your parts.</p>
                </div>
                <button type="button" className="ac-btn">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  Add address
                </button>
              </header>
              <ul className="ac-list">
                {[
                  { name: "Home", line: "8 Example Avenue, Brisbane 4000", isDefault: true },
                  { name: "Work", line: "27 Sample Road, Brisbane 4000" },
                ].map((address) => (
                  <li key={address.name} className="ac-row">
                    <div className="ac-main">
                      <strong>
                        {address.name} {address.isDefault ? <em>Default delivery</em> : null}
                      </strong>
                      <span>{address.line}</span>
                    </div>
                    <div className="ac-actions">
                      <a href="#" className="ac-link">
                        Edit
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
            <section className="ac" aria-labelledby="ac-notify">
              <header className="ac-head">
                <div>
                  <h2 id="ac-notify">Notifications</h2>
                  <p>Choose what we send you.</p>
                </div>
              </header>
              <ul className="ac-list">
                {[
                  { title: "New stock for my vehicles", text: "When parts for your garage arrive", on: (v.tgb1 ?? "#2b6cc4") === "#2b6cc4", toggle: v.tg1 },
                  { title: "Deals by email", text: "Monthly offers, easy to unsubscribe", on: v.tgb2 === "#2b6cc4", toggle: v.tg2 },
                ].map((item) => (
                  <li key={item.title} className="ac-row">
                    <div className="ac-main">
                      <strong>{item.title}</strong>
                      <span>{item.text}</span>
                    </div>
                    <button type="button" role="switch" aria-checked={item.on} aria-label={item.title} className="ac-switch" onClick={item.toggle}>
                      <i />
                    </button>
                  </li>
                ))}
              </ul>
            </section>
            <section className="ac" aria-labelledby="ac-security">
              <header className="ac-head">
                <div>
                  <h2 id="ac-security">{"Login & security"}</h2>
                  <p>How you sign in to your account.</p>
                </div>
              </header>
              <ul className="ac-list">
                <li className="ac-row">
                  <div className="ac-main">
                    <strong>Password</strong>
                    <span>Last changed 12 August 2026</span>
                  </div>
                  <button type="button" className="ac-btn">
                    Change
                  </button>
                </li>
                <li className="ac-row">
                  <div className="ac-main">
                    <strong>Google account</strong>
                    <span>{v.gText}</span>
                  </div>
                  <button type="button" className="ac-btn" onClick={v.gToggle}>
                    {v.gBtn}
                  </button>
                </li>
                <li className="ac-row">
                  <div className="ac-main">
                    <strong>Delete account</strong>
                    <span>Remove your account, garage and saved addresses.</span>
                  </div>
                  <Link href="/login" className="ac-btn is-danger">
                    Delete
                  </Link>
                </li>
              </ul>
            </section>
          </div>{" "}
        </section>{" "}
        <SiteFooter />
      </div>{" "}
    </>
  );
}
