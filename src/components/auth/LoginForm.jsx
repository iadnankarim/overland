"use client";
// Log in, password reset and "logged in" states. State and validation live in LoginView (passed as `v`).
import Link from "next/link";
import { ArrowLeft, CircleCheck } from "lucide-react";
import AuthShell, { Field, GoogleButton, Heading, PasswordField } from "./AuthShell";

export default function LoginForm({ v }) {
  return (
    <AuthShell
      image="/assets/auth/ranger.jpg"
      imagePosition="42% 55%"
      title="Your 4x4, your garage."
      text="Log in to pick up where you left off."
      points={["Parts matched to your saved vehicles", "Track orders and delivery", "Faster checkout next time"]}
      switchText="New here?"
      switchLabel="Create an account"
      switchHref="/register"
    >
      {v.vLogin ? (
        <>
          <Heading title="Log in" text="See your garage, orders and saved parts." />
          <form onSubmit={v.doLogin} noValidate>
            <Field label="Email or phone" error={v.eId ? v.eIdMsg : null}>
              <input type="text" value={v.id} onChange={v.onId} autoComplete="username" placeholder="you@example.com" aria-invalid={v.eId} />
            </Field>
            <PasswordField
              label="Password"
              error={v.ePw ? v.ePwMsg : null}
              type={v.pwType}
              value={v.pw}
              onChange={v.onPw}
              autoComplete="current-password"
              aria-invalid={v.ePw}
              shown={v.pwType === "text"}
              toggleLabel={v.pwAria}
              onToggle={v.togglePw}
              action={
                <button type="button" className="ac-link" onClick={v.goReset}>
                  Forgot password?
                </button>
              }
            />
            <label className="au-check">
              <input type="checkbox" defaultChecked />
              Remember me
            </label>
            <button type="submit" className="ac-btn is-primary au-wide">
              Log in
            </button>
          </form>
          <div className="au-or">or</div>
          <GoogleButton label="Sign in with Google" onClick={v.doGoogle} />
        </>
      ) : null}

      {v.vReset ? (
        <>
          <Heading title="Reset your password" text="Enter your email or phone and we’ll send you a reset link." />
          {v.resetNotSent ? (
            <form onSubmit={v.doReset} noValidate>
              <Field label="Email or phone" error={v.eId ? v.eIdMsg : null}>
                <input type="text" value={v.id} onChange={v.onId} placeholder="you@example.com" aria-invalid={v.eId} />
              </Field>
              <button type="submit" className="ac-btn is-primary au-wide">
                Send reset link
              </button>
            </form>
          ) : (
            <p className="au-notice" role="status">
              <CircleCheck size={18} aria-hidden="true" />
              Check your messages. We sent a reset link to {v.idShown}.
            </p>
          )}
          <button type="button" className="ac-link au-center" onClick={v.goLogin}>
            <ArrowLeft size={15} aria-hidden="true" />
            Back to log in
          </button>
        </>
      ) : null}

      {v.vDone ? (
        <>
          <Heading title="You’re logged in" text="Your garage: 2018 Toyota Hilux SR5" />
          <Link href="/cart" className="ac-btn is-primary au-wide">
            Go to cart
          </Link>
          <Link href="/profile" className="ac-btn au-wide">
            Go to my account
          </Link>
          <Link href="/" className="ac-btn au-wide">
            Back to shop
          </Link>
        </>
      ) : null}
    </AuthShell>
  );
}
