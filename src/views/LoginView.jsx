"use client";
// Generated from overland4x4-prototype/login.html — same markup, styles and behaviour as the prototype.
import Link from "next/link";
import { DCLogic, useDC } from "@/proto/runtime";

class LoginLogic extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { view: "login", id: "", pw: "", showPw: false, tried: false, resetSent: false };
  }
  renderVals() {
    const st = this.state || {};
    const view = st.view || "login";
    const id = st.id || "",
      pw = st.pw || "";
    const t = !!st.tried;
    const idBad = t && id.trim() === "";
    const pwBad = t && view === "login" && pw.length < 6;
    const go = (v) => this.setState({ view: v, tried: false });
    return {
      vLogin: view === "login",
      vReset: view === "reset",
      vDone: view === "done",
      id,
      pw,
      onId: (e) => this.setState({ id: e.target.value }),
      onPw: (e) => this.setState({ pw: e.target.value }),
      pwType: st.showPw ? "text" : "password",
      pwAria: st.showPw ? "Hide password" : "Show password",
      pwEye: st.showPw ? "#2b6cc4" : "#5b6470",
      togglePw: () => this.setState({ showPw: !st.showPw }),
      eId: idBad,
      eIdMsg: "Enter your email or phone number",
      eIdBd: idBad ? "#e5484d" : "transparent",
      ePw: pwBad,
      ePwMsg: pw ? "Password must be at least 6 characters" : "Enter your password",
      ePwBd: pwBad ? "#e5484d" : "transparent",
      doLogin: (e) => {
        if (e && e.preventDefault) e.preventDefault();
        if (id.trim() && pw.length >= 6) go("done");
        else this.setState({ tried: true });
      },
      doGoogle: () => go("done"),
      goReset: () => go("reset"),
      goLogin: () => this.setState({ view: "login", tried: false, resetSent: false }),
      resetSent: !!st.resetSent,
      resetNotSent: !st.resetSent,
      idShown: id || "your email",
      doReset: (e) => {
        if (e && e.preventDefault) e.preventDefault();
        if (id.trim()) this.setState({ resetSent: true, tried: false });
        else this.setState({ tried: true });
      },
    };
  }
}

export default function LoginView() {
  const v = useDC(LoginLogic);
  return (
    <>
      <div
        style={{
          width: "100%",
          minHeight: "1000px",
          background: "#f1f3f6",
          padding: "16px",
          display: "flex",
          flexWrap: "wrap",
          gap: "16px",
        }}
      >
        <div
          style={{
            flex: "1 1 520px",
            position: "relative",
            minHeight: "560px",
            borderRadius: "32px",
            overflow: "hidden",
            background: "#0f1216",
            color: "#ffffff",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "32px",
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
              objectPosition: "70% 60%",
            }}
          />{" "}
          <div
            style={{
              position: "absolute",
              inset: "0",
              background:
                "linear-gradient(180deg, rgba(8,10,14,0.55) 0%, rgba(8,10,14,0.15) 40%, rgba(8,10,14,0.85) 100%)",
            }}
          />{" "}
          <Link href="/" aria-label="OverLand 4x4 home" style={{ position: "relative", alignSelf: "flex-start" }}>
            <img
              src="/assets/overland-logo.png"
              alt="OverLand 4x4"
              style={{ height: "84px", width: "auto", display: "block" }}
            />
          </Link>{" "}
          <div
            style={{ position: "relative", display: "flex", flexDirection: "column", gap: "18px", maxWidth: "480px" }}
          >
            <h2
              style={{
                margin: "0",
                fontSize: "clamp(34px, 3.6vw, 52px)",
                lineHeight: "1.05",
                fontWeight: "700",
                letterSpacing: "-1.5px",
              }}
            >
              Your 4x4, your garage.
            </h2>{" "}
            <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.55", color: "rgba(255,255,255,0.8)" }}>
              Log in to pick up where you left off.
            </p>{" "}
            <ul
              style={{
                margin: "8px 0 0",
                padding: "0",
                listStyle: "none",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              <li style={{ display: "flex", alignItems: "center", gap: "12px", fontSize: "16px" }}>
                <span
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "999px",
                    background: "rgba(255,255,255,0.14)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flex: "none",
                  }}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#9fc3ef"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                </span>
                Parts matched to your saved vehicles
              </li>{" "}
              <li style={{ display: "flex", alignItems: "center", gap: "12px", fontSize: "16px" }}>
                <span
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "999px",
                    background: "rgba(255,255,255,0.14)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flex: "none",
                  }}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#9fc3ef"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                </span>
                Track orders and delivery
              </li>{" "}
              <li style={{ display: "flex", alignItems: "center", gap: "12px", fontSize: "16px" }}>
                <span
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "999px",
                    background: "rgba(255,255,255,0.14)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flex: "none",
                  }}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#9fc3ef"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                </span>
                Faster checkout next time
              </li>
            </ul>{" "}
          </div>{" "}
        </div>{" "}
        <div
          style={{
            flex: "1 1 520px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "40px 16px",
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: "480px",
              background: "#ffffff",
              borderRadius: "32px",
              padding: "32px",
              boxShadow: "0 24px 64px rgba(15,18,22,0.08)",
              display: "flex",
              flexDirection: "column",
              gap: "22px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "12px",
                flexWrap: "wrap",
              }}
            >
              <div style={{ display: "inline-flex", padding: "4px", borderRadius: "999px", background: "#f1f3f6" }}>
                <Link
                  href="/login"
                  aria-current="page"
                  style={{
                    height: "44px",
                    padding: "0 22px",
                    borderRadius: "999px",
                    background: "#ffffff",
                    color: "#1b1f24",
                    boxShadow: "0 2px 8px rgba(15,18,22,0.10)",
                    textDecoration: "none",
                    fontWeight: "500",
                    fontSize: "15px",
                    display: "inline-flex",
                    alignItems: "center",
                  }}
                >
                  Log in
                </Link>{" "}
                <Link
                  href="/register"
                  style={{
                    height: "44px",
                    padding: "0 22px",
                    borderRadius: "999px",
                    color: "#5b6470",
                    textDecoration: "none",
                    fontWeight: "500",
                    fontSize: "15px",
                    display: "inline-flex",
                    alignItems: "center",
                  }}
                >
                  Sign up
                </Link>{" "}
              </div>{" "}
              <Link
                href="/"
                className="authlink"
                style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "14px" }}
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
                  <path d="M19 12H5M11 6l-6 6 6 6" />
                </svg>
                Back to shop
              </Link>{" "}
            </div>{" "}
            {v.vLogin ? (
              <>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <h1 style={{ margin: "0", fontSize: "36px", fontWeight: "700", letterSpacing: "-1px" }}>
                    Welcome back
                  </h1>
                  <p style={{ margin: "0", fontSize: "16px", color: "#5b6470" }}>
                    Log in to see your garage, orders and saved parts.
                  </p>
                </div>{" "}
                <form onSubmit={v.doLogin} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                  <div>
                    <label className="field" style={{ borderColor: v.eIdBd }}>
                      Email or phone
                      <input
                        type="text"
                        value={v.id ?? ""}
                        onChange={v.onId}
                        autoComplete="username"
                        placeholder="you@example.com"
                      />
                    </label>
                    {v.eId ? (
                      <>
                        <span className="err">{v.eIdMsg}</span>
                      </>
                    ) : null}
                  </div>{" "}
                  <div>
                    <div
                      className="field"
                      style={{ borderColor: v.ePwBd, flexDirection: "row", alignItems: "center", gap: "8px" }}
                    >
                      <label style={{ flex: "1", display: "flex", flexDirection: "column", gap: "2px" }}>
                        Password
                        <input type={v.pwType} value={v.pw ?? ""} onChange={v.onPw} autoComplete="current-password" />
                      </label>
                      <button
                        type="button"
                        onClick={v.togglePw}
                        aria-label={v.pwAria}
                        style={{
                          width: "40px",
                          height: "40px",
                          borderRadius: "999px",
                          border: "0",
                          background: "transparent",
                          color: v.pwEye,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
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
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                          <circle cx="12" cy="12" r="3" />
                        </svg>
                      </button>
                    </div>{" "}
                    {v.ePw ? (
                      <>
                        <span className="err">{v.ePwMsg}</span>
                      </>
                    ) : null}
                  </div>{" "}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "12px",
                      fontSize: "15px",
                    }}
                  >
                    <label style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer" }}>
                      <input
                        type="checkbox"
                        defaultChecked
                        style={{ width: "20px", height: "20px", margin: "0", accentColor: "#2b6cc4" }}
                      />
                      Remember me
                    </label>{" "}
                    <button
                      type="button"
                      onClick={v.goReset}
                      className="authlink"
                      style={{
                        border: "0",
                        background: "none",
                        font: "inherit",
                        fontSize: "15px",
                        cursor: "pointer",
                        padding: "8px 0",
                      }}
                    >
                      Forgot password?
                    </button>{" "}
                  </div>{" "}
                  <button
                    type="submit"
                    style={{
                      height: "60px",
                      width: "100%",
                      borderRadius: "999px",
                      border: "0",
                      background: "#2b6cc4",
                      color: "#ffffff",
                      font: "inherit",
                      fontSize: "17px",
                      fontWeight: "500",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "10px",
                    }}
                  >
                    Log in
                  </button>{" "}
                </form>{" "}
                <div style={{ display: "flex", alignItems: "center", gap: "14px", color: "#5b6470", fontSize: "14px" }}>
                  <span style={{ flex: "1", height: "1px", background: "#e2e5ea" }} />
                  or
                  <span style={{ flex: "1", height: "1px", background: "#e2e5ea" }} />
                </div>{" "}
                <button
                  type="button"
                  className="ghost"
                  onClick={v.doGoogle}
                  style={{
                    height: "56px",
                    width: "100%",
                    borderRadius: "999px",
                    border: "1px solid #c9ced6",
                    background: "#ffffff",
                    color: "#1b1f24",
                    font: "inherit",
                    fontSize: "16px",
                    fontWeight: "500",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "12px",
                  }}
                >
                  <span
                    aria-hidden="true"
                    title="Place the official Google logo here"
                    style={{
                      width: "22px",
                      height: "22px",
                      borderRadius: "999px",
                      border: "2px dashed #aab2bd",
                      flex: "none",
                    }}
                  />
                  Sign in with Google
                </button>{" "}
                <p style={{ margin: "0", textAlign: "center", fontSize: "15px", color: "#5b6470" }}>
                  {"New to OverLand4x4? "}
                  <Link href="/register" className="authlink">
                    Create an account
                  </Link>
                </p>{" "}
              </>
            ) : null}{" "}
            {v.vReset ? (
              <>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <h1 style={{ margin: "0", fontSize: "32px", fontWeight: "700", letterSpacing: "-1px" }}>
                    Reset your password
                  </h1>
                  <p style={{ margin: "0", fontSize: "16px", color: "#5b6470" }}>
                    Enter your email or phone and we’ll send you a reset link.
                  </p>
                </div>{" "}
                {v.resetNotSent ? (
                  <>
                    <form onSubmit={v.doReset} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                      <div>
                        <label className="field" style={{ borderColor: v.eIdBd }}>
                          Email or phone
                          <input type="text" value={v.id ?? ""} onChange={v.onId} placeholder="you@example.com" />
                        </label>
                        {v.eId ? (
                          <>
                            <span className="err">{v.eIdMsg}</span>
                          </>
                        ) : null}
                      </div>{" "}
                      <button
                        type="submit"
                        style={{
                          height: "60px",
                          width: "100%",
                          borderRadius: "999px",
                          border: "0",
                          background: "#2b6cc4",
                          color: "#ffffff",
                          font: "inherit",
                          fontSize: "17px",
                          fontWeight: "500",
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: "10px",
                        }}
                      >
                        Send reset link
                      </button>{" "}
                    </form>{" "}
                  </>
                ) : null}{" "}
                {v.resetSent ? (
                  <>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                        padding: "16px",
                        borderRadius: "18px",
                        background: "#e9f5eb",
                        fontSize: "15px",
                      }}
                    >
                      <span
                        style={{
                          width: "32px",
                          height: "32px",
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
                          width="16"
                          height="16"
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
                      {`Check your messages. We sent a reset link to ${v.idShown ?? ""}.`}
                    </div>{" "}
                  </>
                ) : null}{" "}
                <button
                  type="button"
                  onClick={v.goLogin}
                  className="authlink"
                  style={{
                    alignSelf: "center",
                    border: "0",
                    background: "none",
                    font: "inherit",
                    fontSize: "15px",
                    cursor: "pointer",
                    padding: "8px",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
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
                    <path d="M19 12H5M11 6l-6 6 6 6" />
                  </svg>
                  Back to log in
                </button>{" "}
              </>
            ) : null}{" "}
            {v.vDone ? (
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
                  <h1 style={{ margin: "0", fontSize: "32px", fontWeight: "700", letterSpacing: "-1px" }}>
                    You’re logged in
                  </h1>{" "}
                  <p style={{ margin: "0", fontSize: "16px", color: "#5b6470" }}>
                    {"Your garage: "}
                    <b style={{ fontWeight: "500", color: "#1b1f24" }}>2018 Toyota Hilux SR5</b>
                  </p>{" "}
                  <Link
                    href="/cart"
                    style={{
                      height: "60px",
                      width: "100%",
                      borderRadius: "999px",
                      border: "0",
                      background: "#2b6cc4",
                      color: "#ffffff",
                      font: "inherit",
                      fontSize: "17px",
                      fontWeight: "500",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "10px",
                      textDecoration: "none",
                      marginTop: "8px",
                    }}
                  >
                    Go to cart
                  </Link>{" "}
                  <Link
                    href="/profile"
                    className="ghost"
                    style={{
                      height: "56px",
                      width: "100%",
                      borderRadius: "999px",
                      border: "1px solid #c9ced6",
                      background: "#ffffff",
                      color: "#1b1f24",
                      font: "inherit",
                      fontSize: "16px",
                      fontWeight: "500",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "10px",
                      textDecoration: "none",
                    }}
                  >
                    Go to my account
                  </Link>{" "}
                  <Link
                    href="/"
                    className="ghost"
                    style={{
                      height: "56px",
                      width: "100%",
                      borderRadius: "999px",
                      border: "1px solid #c9ced6",
                      background: "#ffffff",
                      color: "#1b1f24",
                      font: "inherit",
                      fontSize: "16px",
                      fontWeight: "500",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "10px",
                      textDecoration: "none",
                    }}
                  >
                    Back to shop
                  </Link>{" "}
                </div>{" "}
              </>
            ) : null}{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </>
  );
}
