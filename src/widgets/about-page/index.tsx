"use client";

import { useState } from "react";
import { SectionHead } from "@/shared/ui/section-head";
import { Eyebrow } from "@/shared/ui/eyebrow";
import { SmartImage } from "@/shared/ui/smart-image";
import { Reveal } from "@/shared/ui/reveal";
import { Field } from "@/shared/ui/field";
import { IMG } from "@/shared/config/images";
import { sendContactMessageAction } from "@/features/send-contact-message/action";

const PROCESS_IMAGES = [IMG.processStep1, IMG.processStep2, IMG.processStep3, IMG.processStep4];
const MASTER_IMAGES = [IMG.masterOne, IMG.masterTwo, IMG.masterThree, IMG.masterFour];

export function AboutPage() {
  return (
    <>
      <section className="px-6 lg:px-14" style={{ padding: "64px 24px 0" }}>
        <div className="eyebrow animate-fade-up">our story · 2019 — present</div>
        <h1
          className="serif animate-fade-up delay-100"
          style={{
            fontSize: "clamp(56px,12vw,156px)",
            margin: "32px 0 0",
            lineHeight: 0.92,
            fontWeight: 400,
            letterSpacing: "-0.03em",
            maxWidth: 1100,
          }}
        >
          Seven years
          <br />
          in the smell of <em style={{ fontStyle: "italic" }}>shavings</em>
          <br />
          and quiet machines.
        </h1>
        <div
          className="grid grid-cols-1 md:grid-cols-3"
          style={{ gap: 48, marginTop: 64, paddingBottom: 64, borderBottom: "1px solid var(--line)" }}
        >
          <Reveal>
            <p
              className="font-serif"
              style={{
                fontSize: 22,
                lineHeight: 1.35,
                color: "var(--ink-2)",
                margin: 0,
                letterSpacing: "-0.005em",
              }}
            >
              Skywood began in a garage outside Lviv, where two carpenter friends made
              cutting boards for neighbors and classmates. Today we have a 400 m² shop,
              twelve makers, and pieces in homes from Kyiv to Berlin.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <div>
              <Eyebrow className="mb-4">philosophy</Eyebrow>
              <p style={{ fontSize: 14, lineHeight: 1.7, margin: 0, color: "var(--ink-2)" }}>
                Every tree has a history — how it grew, when it was felled, which log it
                became. We don&apos;t hide that history under paint, we highlight it. A knot
                is not a flaw, it&apos;s the memory of a branch that looked at the sky.
              </p>
            </div>
          </Reveal>
          <Reveal delay={240}>
            <div>
              <Eyebrow className="mb-4">numbers</Eyebrow>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 14 }}>
                {[
                  ["Pieces made", "4 800+"],
                  ["Makers in shop", "12"],
                  ["m³ of wood / year", "320"],
                  ["Countries shipped", "14"],
                ].map(([k, v]) => (
                  <li
                    key={k}
                    className="flex justify-between items-baseline"
                    style={{ borderBottom: "1px dashed var(--line)", paddingBottom: 8 }}
                  >
                    <span style={{ fontSize: 13, color: "var(--ink-2)" }}>{k}</span>
                    <span className="font-serif" style={{ fontSize: 24 }}>{v}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-6 lg:px-14" style={{ padding: "64px 24px 0" }}>
        <Reveal>
          <SectionHead eyebrow="how a piece is made" title="The process" />
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4" style={{ gap: 24 }}>
          {[
            ["01", "Wood selection", "At the Carpathian sawmill. We check moisture, grain, hardness. Only FSC-certified wood."],
            ["02", "Drying", "6 months air-dry plus 12 days in the kiln. We bring it to 8–10% moisture. Without this, wood cracks within a year."],
            ["03", "Joinery", "Hand-cut mortise and tenon joints, no screws. Six-stage sanding up to 320 grit."],
            ["04", "Finish", "Cold-pressed natural oil. 72-hour rest, quality check, packing, shipping."],
          ].map(([n, t, d], i) => (
            <Reveal key={n} delay={i * 100}>
              <div>
                <SmartImage
                  src={PROCESS_IMAGES[i]}
                  alt={String(t)}
                  label={`STEP ${n}`}
                  variant="warm"
                  zoomOnHover
                  style={{ aspectRatio: "4 / 5" }}
                />
                <div
                  className="mono"
                  style={{ fontSize: 11, letterSpacing: "0.16em", color: "var(--muted)", marginTop: 16 }}
                >
                  {n}
                </div>
                <h3 className="font-serif" style={{ fontSize: 24, margin: "6px 0 0", fontWeight: 400, lineHeight: 1.1 }}>
                  {t}
                </h3>
                <p style={{ fontSize: 13, lineHeight: 1.6, color: "var(--ink-2)", marginTop: 10 }}>{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="px-6 lg:px-14" style={{ padding: "96px 24px 0" }}>
        <Reveal>
          <SectionHead eyebrow="masters" title="The people who make it" action="All makers" />
        </Reveal>
        <div className="grid grid-cols-2 lg:grid-cols-4" style={{ gap: 20 }}>
          {[
            ["Mykhailo", "Founder, carpenter", "12 yrs"],
            ["Andriy", "Shop lead", "8 yrs"],
            ["Olena", "Engraving, finishing", "5 yrs"],
            ["Yarema", "Logs & drying", "3 yrs"],
          ].map(([n, r, y], i) => (
            <Reveal key={n} delay={i * 100}>
              <div>
                <SmartImage
                  src={MASTER_IMAGES[i]}
                  alt={String(n)}
                  label={String(n).toUpperCase()}
                  zoomOnHover
                  style={{ aspectRatio: "4 / 5" }}
                />
                <div style={{ marginTop: 16 }}>
                  <div className="font-serif" style={{ fontSize: 22 }}>{n}</div>
                  <div className="flex justify-between" style={{ marginTop: 6, fontSize: 12, color: "var(--muted)" }}>
                    <span>{r}</span>
                    <span className="mono">{y}</span>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section
        className="text-center"
        style={{
          padding: "128px 24px",
          borderTop: "1px solid var(--line)",
          marginTop: 96,
          borderBottom: "1px solid var(--line)",
        }}
      >
        <Reveal>
          <p
            className="font-serif"
            style={{
              fontSize: "clamp(28px,5vw,56px)",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              margin: "0 auto",
              maxWidth: 1100,
              fontWeight: 400,
            }}
          >
            «Wood forgives all mistakes except haste. We chose slowness — and we
            aren&apos;t ashamed of a single piece that left{" "}
            <em style={{ fontStyle: "italic" }}>our workshop.</em>»
          </p>
          <div
            className="mono"
            style={{ marginTop: 28, fontSize: 11, letterSpacing: "0.16em", color: "var(--muted)" }}
          >
            MYKHAILO DUB · FOUNDER · FOR FORBES, 2024
          </div>
        </Reveal>
      </section>

      <section id="contact" className="px-6 lg:px-14" style={{ padding: "96px 24px 0" }}>
        <Reveal>
          <SectionHead eyebrow="contact" title="Come visit" />
        </Reveal>
        <div className="grid grid-cols-1 lg:grid-cols-3" style={{ gap: 28 }}>
          <Reveal>
            <SmartImage
              src={IMG.mapLviv}
              alt="Lviv workshop"
              label="map · lviv workshop"
              style={{ aspectRatio: "4 / 5" }}
            />
          </Reveal>
          <Reveal delay={120}>
            <div>
              <Eyebrow className="mb-4">WORKSHOP / SHOWROOM</Eyebrow>
              <div className="font-serif" style={{ fontSize: 26, lineHeight: 1.2 }}>
                14 Lisna Street
                <br />
                Bryukhovychi, Lviv
              </div>
              <div style={{ marginTop: 20, fontSize: 14, lineHeight: 1.7, color: "var(--ink-2)" }}>
                MON–FRI 10:00 — 19:00
                <br />
                SAT 11:00 — 16:00
                <br />
                SUN closed
              </div>
              <div style={{ marginTop: 24 }}>
                <Eyebrow className="mb-3">CONTACT</Eyebrow>
                <div style={{ fontSize: 15, lineHeight: 1.8 }}>
                  +1 (415) 555 0167
                  <br />
                  hello@skywood.studio
                  <br />
                  @skywood.woodcraft
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={240}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}

function ContactForm() {
  const [pending, setPending] = useState(false);
  const [info, setInfo] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (formData: FormData) => {
    setPending(true);
    setError(null);
    setInfo(null);
    const res = await sendContactMessageAction(formData);
    if (res.ok) setInfo("Thanks — we'll write back within a day.");
    else setError(res.error);
    setPending(false);
  };

  return (
    <form action={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <Eyebrow>WRITE TO US</Eyebrow>
      <Field label="Your name" name="name" required />
      <Field label="Email or phone" name="contact" required />
      <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <span
          className="mono uppercase"
          style={{ fontSize: 10, letterSpacing: "0.16em", color: "var(--muted)" }}
        >
          MESSAGE
        </span>
        <textarea
          name="message"
          required
          maxLength={500}
          style={{
            border: 0,
            borderBottom: "1.4px solid var(--ink)",
            padding: "8px 0",
            minHeight: 100,
            background: "transparent",
            fontFamily: "var(--serif)",
            fontSize: 18,
            color: "var(--ink)",
            resize: "vertical",
          }}
        />
      </label>
      <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <span
          className="mono uppercase"
          style={{ fontSize: 10, letterSpacing: "0.16em", color: "var(--muted)" }}
        >
          TOPIC
        </span>
        <select
          name="topic"
          defaultValue="custom"
          style={{
            border: 0,
            borderBottom: "1.4px solid var(--ink)",
            padding: "8px 0",
            background: "transparent",
            fontFamily: "var(--serif)",
            fontSize: 18,
            color: "var(--ink)",
          }}
        >
          <option value="custom">Custom order</option>
          <option value="product">Product question</option>
          <option value="partnership">Partnership</option>
          <option value="other">Other</option>
        </select>
      </label>
      {error && <p style={{ color: "var(--warn)", fontSize: 13 }}>{error}</p>}
      {info && <p style={{ color: "var(--good)", fontSize: 13 }}>{info}</p>}
      <button
        type="submit"
        disabled={pending}
        className="btn-primary"
        style={{ alignSelf: "flex-start", marginTop: 8 }}
      >
        {pending ? "Sending…" : "Send →"}
      </button>
    </form>
  );
}
