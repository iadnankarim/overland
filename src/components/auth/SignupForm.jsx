"use client";
// Sign up form and welcome state. State and validation live in SignupView (passed as `v`).
import Link from "next/link";
import AuthShell, { Field, GoogleButton, Heading, PasswordField } from "./AuthShell";

const MAKES = ["Ford", "Toyota", "Nissan", "Mitsubishi", "Isuzu"];

export default function SignupForm({ v }) {
  return (
    <AuthShell
      image="/assets/auth/hilux.jpg"
      imagePosition="55% 72%"
      title="Join the OverLand4x4 crew."
      text="Create a free account in a minute."
      points={["Save your 4x4s in My Garage", "See only parts that fit", "Get alerts for new stock"]}
      switchText="Have an account?"
      switchLabel="Log in"
      switchHref="/login"
    >
      {v.notDone ? (
        <>
          <Heading title="Create your account" text="Save your 4x4 and we’ll show only parts that fit." />
          <GoogleButton label="Sign up with Google" onClick={v.doGoogle} />
          <div className="au-or">or</div>
          <form onSubmit={v.doSignup} noValidate>
            <Field label="Full name" error={v.eName ? v.eNameMsg : null}>
              <input type="text" value={v.name} onChange={v.onName} autoComplete="name" aria-invalid={v.eName} />
            </Field>
            <div className="au-two">
              <Field label="Phone" error={v.ePhone ? v.ePhoneMsg : null}>
                <input type="tel" value={v.phone} onChange={v.onPhone} autoComplete="tel" aria-invalid={v.ePhone} />
              </Field>
              <Field label="Email" error={v.eEmail ? v.eEmailMsg : null}>
                <input type="email" value={v.email} onChange={v.onEmail} autoComplete="email" aria-invalid={v.eEmail} />
              </Field>
            </div>
            <PasswordField
              label="Password"
              error={v.ePw ? "At least 8 characters, with a number" : null}
              type={v.pwType}
              value={v.pw}
              onChange={v.onPw}
              autoComplete="new-password"
              aria-invalid={v.ePw}
              shown={v.pwType === "text"}
              toggleLabel={v.pwAria}
              onToggle={v.togglePw}
            >
              {v.pw ? (
                <div className="au-strength">
                  {[v.sb0, v.sb1, v.sb2, v.sb3].map((color, k) => (
                    <i key={k} style={{ background: color }} />
                  ))}
                  <span style={{ color: v.sColor }}>{v.sLabel}</span>
                </div>
              ) : v.ePw ? null : (
                <p className="au-hint">At least 8 characters, with a number.</p>
              )}
            </PasswordField>
            <fieldset className="au-vehicle">
              <legend>
                Your 4x4 <span>(optional)</span>
              </legend>
              <div>
                <Field label="Make">
                  <select value={v.make} onChange={v.onMake}>
                    <option value="">Select</option>
                    {MAKES.map((make) => (
                      <option key={make}>{make}</option>
                    ))}
                  </select>
                </Field>
                <Field label="Model">
                  <input type="text" value={v.model} onChange={v.onModel} placeholder="e.g. Ranger" />
                </Field>
                <Field label="Year">
                  <input type="text" inputMode="numeric" value={v.year} onChange={v.onYear} placeholder="2018" />
                </Field>
              </div>
            </fieldset>
            <div className="au-agree">
              <label className="au-check">
                <input type="checkbox" defaultChecked />
                Send me new stock alerts
              </label>
              <label className="au-check">
                <input type="checkbox" checked={!!v.terms} onChange={v.onTerms} />
                <span>
                  I agree to the{" "}
                  <a href="#" className="ac-link">
                    Terms
                  </a>{" "}
                  and{" "}
                  <a href="#" className="ac-link">
                    Privacy Policy
                  </a>
                </span>
              </label>
              {v.eTerms ? (
                <p className="au-error" role="alert">
                  Please accept the terms to continue
                </p>
              ) : null}
            </div>
            <button type="submit" className="ac-btn is-primary au-wide">
              Create account
            </button>
          </form>
        </>
      ) : null}

      {v.done ? (
        <>
          <Heading title={`Welcome, ${v.firstName}!`} text={`Your account is ready. We sent a confirmation to ${v.contactShown}.`} />
          {v.hasCar ? (
            <p className="au-notice">
              <span>
                Saved to your garage: <strong>{v.carName}</strong>
              </span>
            </p>
          ) : null}
          <Link href="/shop" className="ac-btn is-primary au-wide">
            Start shopping
          </Link>
          <Link href="/" className="ac-btn au-wide">
            Go to home
          </Link>
        </>
      ) : null}
    </AuthShell>
  );
}
