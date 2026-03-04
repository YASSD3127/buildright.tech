import FadeIn from "./FadeIn";
import { PRICING_TIERS } from "../data/content";

export default function Pricing({ scrollTo }) {
  return (
    <section id="Pricing" style={{ padding: "100px 24px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <FadeIn>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <div className="section-label">Pricing</div>
            <h2
              className="section-title"
              style={{ fontSize: "clamp(32px, 4vw, 52px)", marginBottom: 16 }}
            >
              Transparent pricing, no surprises
            </h2>
            <p style={{ color: "#94A3B8", fontSize: 18, maxWidth: 520, margin: "0 auto" }}>
              Every project is unique. We provide clear, upfront estimates based on your exact
              needs.
            </p>
          </div>
        </FadeIn>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: 24,
            marginBottom: 48,
          }}
        >
          {PRICING_TIERS.map((p, i) => (
            <FadeIn key={p.tier} delay={i * 0.1}>
              <div
                className="card"
                style={{
                  padding: 36,
                  position: "relative",
                  ...(p.highlight
                    ? {
                        border: "2px solid #1F6FEB",
                        boxShadow: "0 0 40px rgba(31,111,235,0.2)",
                      }
                    : {}),
                }}
              >
                {p.highlight && (
                  <div
                    style={{
                      position: "absolute",
                      top: -12,
                      left: "50%",
                      transform: "translateX(-50%)",
                      background: "#1F6FEB",
                      color: "white",
                      padding: "4px 16px",
                      borderRadius: 20,
                      fontSize: 12,
                      fontWeight: 600,
                      letterSpacing: "0.06em",
                      whiteSpace: "nowrap",
                    }}
                  >
                    MOST POPULAR
                  </div>
                )}

                <div
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 11,
                    color: "#3DD5F3",
                    letterSpacing: "0.08em",
                    marginBottom: 12,
                  }}
                >
                  {p.tier.toUpperCase()}
                </div>
                <div
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 400,
                    fontSize: 32,
                    color: "#F5F7FA",
                    marginBottom: 12,
                  }}
                >
                  {p.price}
                </div>
                <p style={{ fontSize: 15, color: "#94A3B8", lineHeight: 1.6, marginBottom: 24 }}>
                  {p.desc}
                </p>

                <ul style={{ listStyle: "none", paddingLeft: 0, marginBottom: 28 }}>
                  {p.features.map((f) => (
                    <li
                      key={f}
                      style={{
                        fontSize: 14,
                        color: "#94A3B8",
                        padding: "7px 0",
                        borderBottom: "1px solid #1A3A5C",
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                      }}
                    >
                      <span style={{ color: "#1F6FEB" }}>✓</span>
                      {f}
                    </li>
                  ))}
                </ul>

                <button
                  className={p.highlight ? "btn-primary" : "btn-outline"}
                  style={{ width: "100%" }}
                  onClick={() => scrollTo("Contact")}
                >
                  Get a Quote
                </button>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn>
          <div
            style={{
              textAlign: "center",
              padding: "28px 32px",
              background: "#0F2440",
              border: "1px solid #1A3A5C",
              borderRadius: 12,
            }}
          >
            <p style={{ color: "#94A3B8", fontSize: 16 }}>
              Pricing depends on scope, features, platforms, design complexity, and timeline.{" "}
              <span style={{ color: "#F5F7FA", fontWeight: 500 }}>
                We provide detailed estimates with no hidden costs.
              </span>
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
