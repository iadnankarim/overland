"use client";
// Generated from overland4x4-prototype/signup.html — same markup, styles and behaviour as the prototype.
import Link from "next/link";
import { DCLogic, useDC, dcBool } from "@/proto/runtime";

class SignupLogic extends DCLogic {
  constructor(props) {
    super(props);
    this.state = {
      name: "",
      phone: "",
      email: "",
      pw: "",
      showPw: false,
      make: "",
      model: "",
      year: "",
      terms: false,
      tried: false,
      done: false,
    };
  }
  renderVals() {
    const st = this.state || {};
    const name = st.name || "",
      phone = st.phone || "",
      email = st.email || "",
      pw = st.pw || "";
    const t = !!st.tried;
    let score = 0;
    if (pw.length >= 6) score++;
    if (pw.length >= 8) score++;
    if (/[0-9]/.test(pw) && /[a-zA-Z]/.test(pw)) score++;
    if (/[^a-zA-Z0-9]/.test(pw) || pw.length >= 12) score++;
    const labels = ["", "Weak", "Okay", "Good", "Strong"];
    const colors = ["#c9ced6", "#e5484d", "#f08c2e", "#2b6cc4", "#3fa34d"];
    const pwOk = pw.length >= 8 && /[0-9]/.test(pw);
    const nameBad = t && !name.trim(),
      phoneBad = t && phone.trim().length < 7,
      emailBad = t && email.indexOf("@") < 1,
      pwBad = t && !pwOk,
      termsBad = t && !st.terms;
    const v = {};
    for (let k = 0; k < 4; k++) v["sb" + k] = k < score ? colors[score] : "#e2e5ea";
    const car = [st.year, st.make, st.model].filter((x) => x && String(x).trim()).join(" ");
    return {
      ...v,
      name,
      phone,
      email,
      pw,
      make: st.make || "",
      model: st.model || "",
      year: st.year || "",
      onName: (e) => this.setState({ name: e.target.value }),
      onPhone: (e) => this.setState({ phone: e.target.value }),
      onEmail: (e) => this.setState({ email: e.target.value }),
      onPw: (e) => this.setState({ pw: e.target.value }),
      onMake: (e) => this.setState({ make: e.target.value }),
      onModel: (e) => this.setState({ model: e.target.value }),
      onYear: (e) => this.setState({ year: e.target.value }),
      onTerms: (e) => this.setState({ terms: e.target.checked }),
      terms: !!st.terms,
      pwType: st.showPw ? "text" : "password",
      pwAria: st.showPw ? "Hide password" : "Show password",
      pwEye: st.showPw ? "#2b6cc4" : "#5b6470",
      togglePw: () => this.setState({ showPw: !st.showPw }),
      sLabel: pw ? labels[score] || "Weak" : "",
      sColor: colors[score] || "#5b6470",
      eName: nameBad,
      eNameMsg: "Enter your name",
      eNameBd: nameBad ? "#e5484d" : "transparent",
      ePhone: phoneBad,
      ePhoneMsg: "Enter a valid phone number",
      ePhoneBd: phoneBad ? "#e5484d" : "transparent",
      eEmail: emailBad,
      eEmailMsg: "Enter a valid email",
      eEmailBd: emailBad ? "#e5484d" : "transparent",
      ePw: pwBad,
      ePwBd: pwBad ? "#e5484d" : "transparent",
      eTerms: termsBad,
      doSignup: (e) => {
        if (e && e.preventDefault) e.preventDefault();
        if (name.trim() && phone.trim().length >= 7 && email.indexOf("@") > 0 && pwOk && st.terms)
          this.setState({ done: true });
        else this.setState({ tried: true });
      },
      doGoogle: () => this.setState({ done: true }),
      done: !!st.done,
      notDone: !st.done,
      firstName: name.trim().split(" ")[0] || "friend",
      contactShown: email || phone || "your email",
      hasCar: !!car,
      carName: car,
    };
  }
}

export default function SignupView() {
  const v = useDC(SignupLogic);
  return (
    <>
      <div
        style={{
          width: "100%",
          minHeight: "1180px",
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
            src="/assets/hero-forest.svg"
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
              Join the OverLand4x4 crew.
            </h2>{" "}
            <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.55", color: "rgba(255,255,255,0.8)" }}>
              Create a free account in a minute.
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
                Save your 4x4s in My Garage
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
                See only parts that fit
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
                Get WhatsApp alerts for new stock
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
                  Log in
                </Link>{" "}
                <Link
                  href="/register"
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
            {v.notDone ? (
              <>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <h1 style={{ margin: "0", fontSize: "36px", fontWeight: "700", letterSpacing: "-1px" }}>
                    Create your account
                  </h1>
                  <p style={{ margin: "0", fontSize: "16px", color: "#5b6470" }}>
                    It takes a minute. Save your 4x4 and we’ll show only parts that fit.
                  </p>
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
                  Sign up with Google
                </button>{" "}
                <div style={{ display: "flex", alignItems: "center", gap: "14px", color: "#5b6470", fontSize: "14px" }}>
                  <span style={{ flex: "1", height: "1px", background: "#e2e5ea" }} />
                  or sign up with email
                  <span style={{ flex: "1", height: "1px", background: "#e2e5ea" }} />
                </div>{" "}
                <form onSubmit={v.doSignup} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                  <div>
                    <label className="field" style={{ borderColor: v.eNameBd }}>
                      Full name
                      <input type="text" value={v.name ?? ""} onChange={v.onName} autoComplete="name" />
                    </label>
                    {v.eName ? (
                      <>
                        <span className="err">{v.eNameMsg}</span>
                      </>
                    ) : null}
                  </div>{" "}
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                      gap: "14px",
                    }}
                  >
                    <div>
                      <label className="field" style={{ borderColor: v.ePhoneBd }}>
                        Phone / WhatsApp
                        <input type="tel" value={v.phone ?? ""} onChange={v.onPhone} autoComplete="tel" />
                      </label>
                      {v.ePhone ? (
                        <>
                          <span className="err">{v.ePhoneMsg}</span>
                        </>
                      ) : null}
                    </div>{" "}
                    <div>
                      <label className="field" style={{ borderColor: v.eEmailBd }}>
                        Email
                        <input type="email" value={v.email ?? ""} onChange={v.onEmail} autoComplete="email" />
                      </label>
                      {v.eEmail ? (
                        <>
                          <span className="err">{v.eEmailMsg}</span>
                        </>
                      ) : null}
                    </div>{" "}
                  </div>{" "}
                  <div>
                    <div
                      className="field"
                      style={{ borderColor: v.ePwBd, flexDirection: "row", alignItems: "center", gap: "8px" }}
                    >
                      <label style={{ flex: "1", display: "flex", flexDirection: "column", gap: "2px" }}>
                        Password
                        <input type={v.pwType} value={v.pw ?? ""} onChange={v.onPw} autoComplete="new-password" />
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
                    <div style={{ display: "flex", alignItems: "center", gap: "6px", marginTop: "8px" }}>
                      <span
                        style={{
                          flex: "1",
                          height: "6px",
                          borderRadius: "999px",
                          background: v.sb0,
                          transition: "background .2s",
                        }}
                      />{" "}
                      <span
                        style={{
                          flex: "1",
                          height: "6px",
                          borderRadius: "999px",
                          background: v.sb1,
                          transition: "background .2s",
                        }}
                      />{" "}
                      <span
                        style={{
                          flex: "1",
                          height: "6px",
                          borderRadius: "999px",
                          background: v.sb2,
                          transition: "background .2s",
                        }}
                      />{" "}
                      <span
                        style={{
                          flex: "1",
                          height: "6px",
                          borderRadius: "999px",
                          background: v.sb3,
                          transition: "background .2s",
                        }}
                      />
                      <span
                        style={{
                          minWidth: "64px",
                          textAlign: "right",
                          fontSize: "13px",
                          fontWeight: "500",
                          color: v.sColor,
                        }}
                      >
                        {v.sLabel}
                      </span>
                    </div>{" "}
                    {v.ePw ? (
                      <>
                        <span className="err">At least 8 characters, with a number</span>
                      </>
                    ) : null}{" "}
                  </div>{" "}
                  <fieldset
                    style={{
                      border: "0",
                      margin: "0",
                      padding: "16px",
                      borderRadius: "20px",
                      background: "#f7f8fa",
                      display: "flex",
                      flexDirection: "column",
                      gap: "10px",
                    }}
                  >
                    <legend
                      style={{ float: "left", padding: "0", marginBottom: "4px", fontSize: "15px", fontWeight: "500" }}
                    >
                      {"Save your 4x4 "}
                      <span style={{ fontWeight: "400", color: "#5b6470" }}>(optional)</span>
                    </legend>{" "}
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
                        gap: "10px",
                        clear: "both",
                      }}
                    >
                      <label className="field" style={{ background: "#ffffff" }}>
                        Make
                        <select value={v.make ?? ""} onChange={v.onMake}>
                          <option value="">Select</option>
                          <option>Toyota</option>
                          <option>Nissan</option>
                          <option>Mitsubishi</option>
                          <option>Isuzu</option>
                          <option>Ford</option>
                        </select>
                      </label>{" "}
                      <label className="field" style={{ background: "#ffffff" }}>
                        Model
                        <input type="text" value={v.model ?? ""} onChange={v.onModel} placeholder="e.g. Hilux" />
                      </label>{" "}
                      <label className="field" style={{ background: "#ffffff" }}>
                        Year
                        <input
                          type="text"
                          inputMode="numeric"
                          value={v.year ?? ""}
                          onChange={v.onYear}
                          placeholder="2018"
                        />
                      </label>{" "}
                    </div>{" "}
                  </fieldset>{" "}
                  <label
                    style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "15px", cursor: "pointer" }}
                  >
                    <input
                      type="checkbox"
                      defaultChecked
                      style={{ width: "20px", height: "20px", margin: "0", accentColor: "#2b6cc4" }}
                    />
                    Send me new stock alerts on WhatsApp
                  </label>{" "}
                  <div>
                    <label
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "10px",
                        fontSize: "15px",
                        cursor: "pointer",
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={dcBool(v.terms)}
                        onChange={v.onTerms}
                        style={{
                          width: "20px",
                          height: "20px",
                          margin: "1px 0 0",
                          accentColor: "#2b6cc4",
                          flex: "none",
                        }}
                      />
                      <span>
                        {"I agree to the "}
                        <a href="#" className="authlink">
                          Terms
                        </a>
                        {" and "}
                        <a href="#" className="authlink">
                          Privacy Policy
                        </a>
                      </span>
                    </label>{" "}
                    {v.eTerms ? (
                      <>
                        <span className="err">Please accept the terms to continue</span>
                      </>
                    ) : null}{" "}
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
                    Create account
                  </button>{" "}
                </form>{" "}
                <p style={{ margin: "0", textAlign: "center", fontSize: "15px", color: "#5b6470" }}>
                  {"Already have an account? "}
                  <Link href="/login" className="authlink">
                    Log in
                  </Link>
                </p>{" "}
              </>
            ) : null}{" "}
            {v.done ? (
              <>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "14px",
                    textAlign: "center",
                    padding: "16px 0",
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
                  <h1
                    style={{ margin: "0", fontSize: "32px", fontWeight: "700", letterSpacing: "-1px" }}
                  >{`Welcome, ${v.firstName ?? ""}!`}</h1>{" "}
                  <p
                    style={{ margin: "0", fontSize: "16px", color: "#5b6470" }}
                  >{`Your account is ready. We sent a confirmation to ${v.contactShown ?? ""}.`}</p>{" "}
                  {v.hasCar ? (
                    <>
                      <div
                        style={{
                          width: "100%",
                          display: "flex",
                          alignItems: "center",
                          gap: "14px",
                          padding: "14px",
                          borderRadius: "20px",
                          background: "#f7f8fa",
                          textAlign: "left",
                        }}
                      >
                        <span
                          style={{
                            width: "96px",
                            height: "64px",
                            borderRadius: "14px",
                            background: "#ffffff",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flex: "none",
                          }}
                        >
                          <img src="/assets/vehicle-sand.svg" alt="" style={{ width: "86px" }} />
                        </span>{" "}
                        <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                          <span style={{ fontSize: "13px", color: "#5b6470" }}>Saved to your garage</span>
                          <span style={{ fontSize: "17px", fontWeight: "500" }}>{v.carName}</span>
                        </span>{" "}
                      </div>{" "}
                    </>
                  ) : null}{" "}
                  <Link
                    href="/shop"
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
                      marginTop: "6px",
                    }}
                  >
                    Start shopping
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
                    Go to home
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
