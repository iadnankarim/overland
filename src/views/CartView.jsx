"use client";
// Generated from overland4x4-prototype/cart.html — same markup, styles and behaviour as the prototype.
import Link from "next/link";
import SiteFooter from "@/components/layout/SiteFooter";
import HeaderSearch from "@/components/layout/HeaderSearch";
import CartContent from "@/components/cart/CartContent";
import { DCLogic, useDC } from "@/proto/runtime";

class CartLogic extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { inCart: [true, true, true], qty: [1, 1, 2], dl: 0, fit: false, code: false };
  }
  renderVals() {
    const st = this.state || {};
    const inCart = st.inCart || [true, true, true];
    const qty = st.qty || [1, 1, 2];
    const max = [1, 1, 2];
    const v = {};
    let count = 0;
    for (let k = 0; k < 3; k++) {
      v["in" + k] = !!inCart[k];
      if (inCart[k]) count += qty[k];
      v["qty" + k] = String(qty[k]);
      v["decOp" + k] = qty[k] <= 1 ? "0.4" : "1";
      v["incOp" + k] = qty[k] >= max[k] ? "0.4" : "1";
      v["dec" + k] = () => {
        const q = qty.slice();
        q[k] = Math.max(1, q[k] - 1);
        this.setState({ qty: q });
      };
      v["inc" + k] = () => {
        const q = qty.slice();
        q[k] = Math.min(max[k], q[k] + 1);
        this.setState({ qty: q });
      };
      v["rm" + k] = () => {
        const c = inCart.slice();
        c[k] = false;
        this.setState({ inCart: c });
      };
    }
    const dl = st.dl || 0;
    for (let k = 0; k < 2; k++) {
      const on = dl === k;
      v["dl" + k] = () => this.setState({ dl: k });
      v["dlbd" + k] = on ? "#2b6cc4" : "#e2e5ea";
      v["dlbg" + k] = on ? "#f3f7fd" : "#ffffff";
      v["dlrd" + k] = on ? "#2b6cc4" : "#c9ced6";
      v["dldot" + k] = on ? "#2b6cc4" : "transparent";
    }
    const fit = !!st.fit;
    return {
      ...v,
      itemCount: count + (count === 1 ? " item" : " items"),
      hasItems: count > 0,
      isEmpty: count === 0,
      restore: () => this.setState({ inCart: [true, true, true] }),
      dlLabel: dl === 0 ? "Delivery" : "Click & collect",
      dlPrice: dl === 0 ? "[PRICE]" : "Free",
      toggleFit: () => this.setState({ fit: !fit }),
      fitOn: fit,
      fitBd: fit ? "#2b6cc4" : "#e2e5ea",
      fitBg: fit ? "#f3f7fd" : "#ffffff",
      swBg: fit ? "#2b6cc4" : "#c9ced6",
      swX: fit ? "23px" : "3px",
      codeOn: !!st.code,
      codeBtn: st.code ? "Applied" : "Apply",
      applyCode: (e) => {
        if (e && e.preventDefault) e.preventDefault();
        this.setState({ code: true });
      },
      cart: String(count),
    };
  }
}

export default function CartView() {
  const v = useDC(CartLogic);
  return (
    <>
      <div style={{ width: "100%", background: "#f1f3f6" }}>
        <section aria-label="Cart" style={{ padding: "16px 16px 0" }}>
          <div
            className="page-hero is-compact"
            style={{
              position: "relative",
              borderRadius: "32px",
              overflow: "hidden",
              background: "#0f1216",
              paddingBottom: "130px",
            }}
          >
            <img
              src="/assets/hero-mountain.svg"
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
                  aria-current="page"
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
                padding: "32px 32px 0",
                display: "flex",
                flexWrap: "wrap",
                alignItems: "flex-end",
                justifyContent: "space-between",
                gap: "24px",
                color: "#ffffff",
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                <nav
                  aria-label="Breadcrumb"
                  style={{ display: "flex", gap: "8px", fontSize: "14px", color: "rgba(255,255,255,0.7)" }}
                >
                  <Link href="/" style={{ color: "rgba(255,255,255,0.85)", textDecoration: "none" }}>
                    Home
                  </Link>
                  <span>/</span>
                  <span style={{ color: "#ffffff" }}>Cart</span>
                </nav>{" "}
                <h1
                  style={{
                    margin: "0",
                    fontSize: "clamp(34px, 4vw, 56px)",
                    lineHeight: "1",
                    fontWeight: "700",
                    letterSpacing: "-2px",
                  }}
                >
                  {"Your cart "}
                  <span style={{ color: "rgba(255,255,255,0.5)", fontWeight: "500" }}>{`(${v.itemCount ?? ""})`}</span>
                </h1>{" "}
              </div>{" "}
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "4px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span
                    style={{
                      width: "32px",
                      height: "32px",
                      borderRadius: "999px",
                      background: "#ffffff",
                      color: "#1b1f24",
                      fontSize: "14px",
                      fontWeight: "700",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    1
                  </span>{" "}
                  <span style={{ fontSize: "15px", fontWeight: "500", color: "#ffffff" }}>Cart</span>{" "}
                  <span
                    style={{ width: "40px", height: "2px", background: "rgba(255,255,255,0.25)", margin: "0 6px" }}
                  />{" "}
                </div>{" "}
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span
                    style={{
                      width: "32px",
                      height: "32px",
                      borderRadius: "999px",
                      background: "rgba(255,255,255,0.14)",
                      color: "#ffffff",
                      fontSize: "14px",
                      fontWeight: "700",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    2
                  </span>{" "}
                  <span style={{ fontSize: "15px", fontWeight: "500", color: "rgba(255,255,255,0.65)" }}>Delivery</span>{" "}
                  <span
                    style={{ width: "40px", height: "2px", background: "rgba(255,255,255,0.25)", margin: "0 6px" }}
                  />{" "}
                </div>{" "}
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span
                    style={{
                      width: "32px",
                      height: "32px",
                      borderRadius: "999px",
                      background: "rgba(255,255,255,0.14)",
                      color: "#ffffff",
                      fontSize: "14px",
                      fontWeight: "700",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    3
                  </span>{" "}
                  <span style={{ fontSize: "15px", fontWeight: "500", color: "rgba(255,255,255,0.65)" }}>Payment</span>{" "}
                  <span
                    style={{ width: "40px", height: "2px", background: "rgba(255,255,255,0.25)", margin: "0 6px" }}
                  />{" "}
                </div>{" "}
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span
                    style={{
                      width: "32px",
                      height: "32px",
                      borderRadius: "999px",
                      background: "rgba(255,255,255,0.14)",
                      color: "#ffffff",
                      fontSize: "14px",
                      fontWeight: "700",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    4
                  </span>{" "}
                  <span style={{ fontSize: "15px", fontWeight: "500", color: "rgba(255,255,255,0.65)" }}>
                    Done
                  </span>{" "}
                </div>
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </section>{" "}
        <CartContent v={v} />
        <SiteFooter />
      </div>{" "}
    </>
  );
}
