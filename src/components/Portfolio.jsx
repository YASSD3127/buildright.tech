import FadeIn from "./FadeIn";
import { PORTFOLIO } from "../data/portfolio";

export default function Portfolio() {
  return (
    <section
      id="Portfolio"
      style={{
        background: "#060F1E",
        padding: "100px 24px",
        borderTop: "1px solid #1A3A5C",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <FadeIn>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <div className="section-label">Portfolio</div>
            <h2
              className="section-title"
              style={{ fontSize: "clamp(32px, 4vw, 52px)", marginBottom: 16 }}
            >
              What we've built
            </h2>
            <p style={{ color: "#94A3B8", fontSize: 18, maxWidth: 500, margin: "0 auto" }}>
              Sample projects showing the kind of work we deliver across industries.
            </p>
          </div>
        </FadeIn>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
            gap: 28,
          }}
        >
          {PORTFOLIO.map((p, i) => (
            <FadeIn key={p.title} delay={i * 0.1}>
              <div className="card" style={{ padding: 0, overflow: "hidden" }}>
                {/* Card header image */}
                <div
                  style={{
                    height: 180,
                    background: "linear-gradient(135deg, #0F2440, #1A3A5C)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    position: "relative",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "radial-gradient(circle at 30% 50%, rgba(31,111,235,0.2), transparent)",
                    }}
                  />
                  <span
                    style={{
                      fontFamily: "'Syne', sans-serif",
                      fontWeight: 800,
                      fontSize: 42,
                      color: "rgba(31,111,235,0.3)",
                    }}
                  >
                    {p.title[0]}
                  </span>
                </div>

                <div style={{ padding: 28 }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: 16,
                    }}
                  >
                    <span className="tag">{p.tag}</span>
                    <span style={{ fontSize: 12, color: "#4A5568" }}>{p.client}</span>
                  </div>

                  <h3
                    style={{
                      fontFamily: "'Syne', sans-serif",
                      fontWeight: 700,
                      fontSize: 22,
                      color: "#F5F7FA",
                      marginBottom: 12,
                    }}
                  >
                    {p.title}
                  </h3>

                  <div style={{ display: "grid", gap: 10, marginBottom: 20 }}>
                    <div>
                      <span
                        style={{
                          fontSize: 12,
                          color: "#4A5568",
                          textTransform: "uppercase",
                          letterSpacing: "0.06em",
                        }}
                      >
                        Problem ·{" "}
                      </span>
                      <span style={{ fontSize: 14, color: "#94A3B8" }}>{p.problem}</span>
                    </div>
                    <div>
                      <span
                        style={{
                          fontSize: 12,
                          color: "#4A5568",
                          textTransform: "uppercase",
                          letterSpacing: "0.06em",
                        }}
                      >
                        Solution ·{" "}
                      </span>
                      <span style={{ fontSize: 14, color: "#94A3B8" }}>{p.solution}</span>
                    </div>
                  </div>

                  {/* Tech stack */}
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
                    {p.stack.map((t) => (
                      <span
                        key={t}
                        style={{
                          background: "#1A3A5C",
                          color: "#3DD5F3",
                          borderRadius: 4,
                          padding: "4px 10px",
                          fontSize: 12,
                          fontFamily: "'JetBrains Mono', monospace",
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Outcome */}
                  <div
                    style={{
                      padding: "12px 16px",
                      background: "rgba(31,111,235,0.08)",
                      border: "1px solid rgba(31,111,235,0.2)",
                      borderRadius: 8,
                    }}
                  >
                    <span style={{ fontSize: 13, color: "#3DD5F3", fontWeight: 600 }}>
                      Outcome:{" "}
                    </span>
                    <span style={{ fontSize: 13, color: "#94A3B8" }}>{p.outcome}</span>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
