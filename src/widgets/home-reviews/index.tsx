import { Reveal } from "@/shared/ui/reveal";

const REVIEWS = [
  [
    "Andriy K.",
    "Kyiv",
    "The Polissia table has been in our living room for two years. It survived two kid birthday parties and endless family dinners — and it only got more beautiful.",
  ],
  [
    "Solomiya B.",
    "Lviv",
    "I ordered a board set as a gift for mom. The engraving is its own magic: name, date, a tiny branch. Mom cried.",
  ],
  [
    "Ostap M.",
    "Berlin",
    "They shipped a cabinet to Berlin without a single scratch. Packed better than Lego. Respect to the makers.",
  ],
];

export function HomeReviews() {
  return (
    <section className="px-6 lg:px-14" style={{ padding: "80px 24px 96px" }}>
      <div style={{ borderTop: "1px solid var(--line)", paddingTop: 48 }}>
        <Reveal>
          <div className="eyebrow" style={{ marginBottom: 32 }}>05 · words from clients</div>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-3" style={{ gap: 40 }}>
          {REVIEWS.map(([n, c, t], i) => (
            <Reveal key={n} delay={i * 120}>
              <div>
                <p
                  className="font-serif"
                  style={{
                    fontSize: 22,
                    lineHeight: 1.4,
                    margin: 0,
                    letterSpacing: "-0.005em",
                  }}
                >
                  «{t}»
                </p>
                <div style={{ marginTop: 20, fontSize: 12, color: "var(--muted)" }}>
                  <span className="mono" style={{ letterSpacing: "0.12em" }}>
                    {n.toUpperCase()}
                  </span>{" "}
                  · {c}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
