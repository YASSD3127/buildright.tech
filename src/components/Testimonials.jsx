import FadeIn from "./FadeIn";
import { TESTIMONIALS } from "../data/content";

export default function Testimonials() {
  return (
    <section
      style={{
        background: "#060F1E",
        padding: "100px 24px",
        borderTop: "1px solid #1A3A5C",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <FadeIn>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div className="section-label">Testimonials</div>
            <h2 className="section-title" style={{ fontSize: "clamp(28px, 3vw, 44px)" }}>
              What clients say
            </h2>
          </div>
        </FadeIn>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: 24,
          }}
        >
          {TESTIMONIALS.map((t, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="card" style={{ padding: 32 }}>
                <div
                  style={{
                    fontSize: 40,
                    color: "#1F6FEB",
                    lineHeight: 1,
                    marginBottom: 20,
                    fontFamily: "Georgia, serif",
                  }}
                >
                  "
                </div>
                <p
                  style={{
                    fontSize: 16,
                    color: "#94A3B8",
                    lineHeight: 1.75,
                    marginBottom: 24,
                    fontStyle: "italic",
                  }}
                >
                  {t.text}
                </p>
                <div style={{ borderTop: "1px solid #1A3A5C", paddingTop: 20 }}>
                  <div
                    style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, color: "#F5F7FA" }}
                  >
                    {t.name}
                  </div>
                  <div style={{ fontSize: 13, color: "#4A5568", marginTop: 4 }}>{t.role}</div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
