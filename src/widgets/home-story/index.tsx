import Link from "next/link";
import { SmartImage } from "@/shared/ui/smart-image";
import { Reveal } from "@/shared/ui/reveal";
import { IMG } from "@/shared/config/images";

export function HomeStory() {
  return (
    <section className="px-6 lg:px-14" style={{ padding: "80px 24px 32px" }}>
      <div className="grid grid-cols-1 lg:grid-cols-3" style={{ gap: 24 }}>
        <Reveal>
          <div>
            <div className="eyebrow">04 · workshop</div>
            <h3
              className="font-serif"
              style={{
                fontSize: "clamp(32px,5vw,44px)",
                fontWeight: 400,
                lineHeight: 1.05,
                margin: "20px 0 0",
                letterSpacing: "-0.01em",
              }}
            >
              From log
              <br />
              to your
              <br />
              table.
            </h3>
            <p
              style={{
                fontSize: 14,
                lineHeight: 1.6,
                color: "var(--ink-2)",
                marginTop: 24,
              }}
            >
              Seven years ago we started with cutting boards in a garage outside
              Lviv. Today twelve makers work in our shop, and we accompany every
              piece from the log on the sawmill to delivery at your door.
            </p>
            <Link
              href="/about"
              className="hover-underline"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                marginTop: 24,
                borderBottom: "1px solid var(--ink)",
                paddingBottom: 4,
                fontSize: 13,
              }}
            >
              Workshop story →
            </Link>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <SmartImage
            src={IMG.workshopProcess}
            alt="Workshop process"
            label="workshop · process"
            style={{ aspectRatio: "4 / 5", alignSelf: "end" }}
          />
        </Reveal>
        <Reveal delay={240}>
          <SmartImage
            src={IMG.masterAtWork}
            alt="Master at work"
            label="master at work"
            variant="warm"
            style={{ aspectRatio: "4 / 5" }}
          />
        </Reveal>
      </div>
    </section>
  );
}
