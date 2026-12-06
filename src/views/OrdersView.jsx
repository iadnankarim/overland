"use client";
// Generated from overland4x4-prototype/orders.html — same markup, styles and behaviour as the prototype.
import Link from "next/link";
import SiteFooter from "@/components/layout/SiteFooter";
import HeaderSearch from "@/components/layout/HeaderSearch";
import OrderList from "@/components/orders/OrderList";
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
          <OrderList v={v} />
        </section>{" "}
        <SiteFooter />
      </div>{" "}
    </>
  );
}
