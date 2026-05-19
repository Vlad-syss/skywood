"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Field } from "@/shared/ui/field";
import { Checkbox } from "@/shared/ui/checkbox";
import { Logo } from "@/shared/ui/logo";
import { SmartImage } from "@/shared/ui/smart-image";
import { IMG } from "@/shared/config/images";
import { signUpAction, signInAction, sendMagicLinkAction } from "@/features/auth/actions";

type Mode = "signup" | "signin" | "magic";

export function AuthForm() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("signup");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [agree, setAgree] = useState(true);

  const onSubmit = async (formData: FormData) => {
    setPending(true);
    setError(null);
    setInfo(null);
    try {
      if (mode === "signup") {
        if (!agree) {
          setError("Please accept the terms first");
          setPending(false);
          return;
        }
        const res = await signUpAction(formData);
        if (!res.ok) setError(res.error);
        else {
          setInfo("Check your inbox to confirm your account.");
        }
      } else if (mode === "signin") {
        const res = await signInAction(formData);
        if (!res.ok) setError(res.error);
        else router.push("/account");
      } else {
        const res = await sendMagicLinkAction(formData);
        if (!res.ok) setError(res.error);
        else setInfo("Magic link sent. Check your inbox.");
      }
    } finally {
      setPending(false);
    }
  };

  return (
    <div
      className="grid grid-cols-1 lg:grid-cols-2"
      style={{ minHeight: "100vh" }}
    >
      <SmartImage
        src={IMG.masterAtWork}
        alt="Master at work"
        label="craft photo · master at work"
        variant="warm"
        priority
        style={{ position: "relative", minHeight: 320 }}
        imageStyle={{ filter: "brightness(0.85)" }}
      >
        <div
          style={{
            position: "absolute",
            bottom: 40,
            left: 40,
            right: 40,
            color: "#faf8f3",
            mixBlendMode: "difference",
          }}
        >
          <div className="eyebrow" style={{ color: "rgba(255,255,255,.7)" }}>
            glad you&apos;re here
          </div>
          <h2
            className="serif"
            style={{
              fontSize: "clamp(40px,7vw,72px)",
              margin: "16px 0 0",
              lineHeight: 0.95,
              fontWeight: 400,
              letterSpacing: "-0.02em",
            }}
          >
            Sign up
            <br />
            <em style={{ fontStyle: "italic" }}>= 10% off</em>
          </h2>
          <p
            className="font-serif"
            style={{
              fontSize: 17,
              lineHeight: 1.4,
              marginTop: 20,
              maxWidth: 360,
              color: "rgba(250,248,243,.85)",
            }}
          >
            Save favorites, browse order history, and get early access to new
            collections.
          </p>
        </div>
      </SmartImage>

      <div
        className="animate-fade-up delay-200"
        style={{
          display: "flex",
          flexDirection: "column",
          padding: "32px 32px",
          height: "100%",
          overflow: "auto",
        }}
      >
        <div className="flex justify-between items-center">
          <Logo size={22} />
          <Link href="/" style={{ fontSize: 12, color: "var(--muted)" }}>
            ← Back
          </Link>
        </div>

        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            maxWidth: 440,
            margin: "32px auto",
            width: "100%",
          }}
        >
          <div className="flex" style={{ borderBottom: "1px solid var(--line)" }}>
            {([
              ["signup", "Sign up"],
              ["signin", "Sign in"],
              ["magic", "Magic link"],
            ] as const).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setMode(key)}
                style={{
                  flex: 1,
                  padding: "14px 0",
                  background: "transparent",
                  border: 0,
                  borderBottom: mode === key ? "2px solid var(--ink)" : "2px solid transparent",
                  marginBottom: -1,
                  fontSize: 14,
                  fontWeight: mode === key ? 500 : 400,
                  color: mode === key ? "var(--ink)" : "var(--muted)",
                }}
              >
                {label}
              </button>
            ))}
          </div>

          <h1
            className="font-serif"
            style={{
              fontSize: "clamp(36px,5vw,52px)",
              margin: "32px 0 0",
              lineHeight: 1.0,
              fontWeight: 400,
              letterSpacing: "-0.02em",
            }}
          >
            {mode === "signup" && (
              <>
                Create your
                <br />
                <em style={{ fontStyle: "italic" }}>account.</em>
              </>
            )}
            {mode === "signin" && (
              <>
                Welcome
                <br />
                <em style={{ fontStyle: "italic" }}>back.</em>
              </>
            )}
            {mode === "magic" && (
              <>
                One-click
                <br />
                <em style={{ fontStyle: "italic" }}>sign in.</em>
              </>
            )}
          </h1>

          <form action={onSubmit} style={{ marginTop: 32, display: "flex", flexDirection: "column", gap: 18 }}>
            {mode === "signup" && (
              <Field label="Full name" name="fullName" required />
            )}
            <Field label="Email" name="email" type="email" required />
            {mode !== "magic" && (
              <Field
                label="Password"
                name="password"
                type="password"
                minLength={6}
                required
              />
            )}

            {mode === "signup" && (
              <div style={{ marginTop: 8, fontSize: 13, color: "var(--ink-2)", display: "flex", flexDirection: "column", gap: 10 }}>
                <Checkbox
                  checked={agree}
                  onChange={setAgree}
                  label={
                    <span>
                      I accept the <u>Terms</u> and <u>Privacy Policy</u>
                    </span>
                  }
                />
                <Checkbox label={<span>Subscribe to monthly newsletter</span>} />
              </div>
            )}

            {error && <p style={{ color: "var(--warn)", fontSize: 13 }}>{error}</p>}
            {info && <p style={{ color: "var(--good)", fontSize: 13 }}>{info}</p>}

            <button
              type="submit"
              disabled={pending}
              className="btn-primary"
              style={{ width: "100%", justifyContent: "center", marginTop: 8, padding: "16px 22px" }}
            >
              {pending
                ? "Working…"
                : mode === "signup"
                  ? "Sign up →"
                  : mode === "signin"
                    ? "Sign in →"
                    : "Send magic link →"}
            </button>
          </form>

          <div
            className="flex items-center"
            style={{ gap: 12, marginTop: 28, color: "var(--muted)", fontSize: 11, letterSpacing: "0.16em" }}
          >
            <span style={{ flex: 1, height: 1, background: "var(--line)" }} />
            <span className="mono">OR FAST</span>
            <span style={{ flex: 1, height: 1, background: "var(--line)" }} />
          </div>
          <div className="grid grid-cols-2" style={{ gap: 10, marginTop: 16 }}>
            <button
              type="button"
              disabled
              title="Demo only"
              style={{
                padding: "14px 18px",
                border: "1px solid var(--line)",
                background: "transparent",
                fontSize: 13,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                opacity: 0.55,
                cursor: "not-allowed",
              }}
            >
              <span className="mono" style={{ letterSpacing: "0.08em" }}>G</span> Google
            </button>
            <button
              type="button"
              disabled
              title="Demo only"
              style={{
                padding: "14px 18px",
                border: "1px solid var(--line)",
                background: "transparent",
                fontSize: 13,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                opacity: 0.55,
                cursor: "not-allowed",
              }}
            >
              <span className="mono"></span> Apple
            </button>
          </div>
          <p style={{ fontSize: 10, color: "var(--muted)", marginTop: 8, textAlign: "center" }}>
            OAuth shown for design parity — disabled in demo
          </p>
        </div>

        <div
          className="flex justify-between mono"
          style={{ fontSize: 10, letterSpacing: "0.14em", color: "var(--muted)", marginTop: 24 }}
        >
          <span>© 2026 SKYWOOD</span>
          <span>SECURE · TLS 1.3</span>
        </div>
      </div>
    </div>
  );
}
