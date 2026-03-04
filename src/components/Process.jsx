import FadeIn from "./FadeIn";
import { PROCESS } from "../data/content";

export default function Process() {
  return (
    <section id="Process" style={{ padding: "100px 24px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <FadeIn>
          <div style={{ textAlign: "center", marginBottom: 72 }}>
            <div className="section-label">Process</div>
            <h2
              className="section-title"
              style={{ fontSize: "clamp(32px, 4vw, 52px)", marginBottom: 16 }}
            >
              How we work
            </h2>
            <p style={{ color: "#94A3B8", fontSize: 18, maxWidth: 480, margin: "0 auto" }}>
              A clear, collaborative process — so you always know exactly where your project stands.
            </p>
          </div>
        </FadeIn>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
            gap: 18,
          }}
        >
          {PROCESS.map((step, i) => (
            <FadeIn key={step.num} delay={i * 0.08}>
              <div
                style={{
                  padding: "28px 20px",
                  background: i % 2 === 0 ? "#0F2440" : "#060F1E",
                  border: "1px solid #1A3A5C",
                  borderRadius: 8,
                  height: "100%",
                }}
              >
                <div
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontWeight: 500,
                    fontSize: 13,
                    color: "#1F6FEB",
                    marginBottom: 16,
                  }}
                >
                  {step.num}
                </div>
                <h4
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 700,
                    fontSize: 16,
                    color: "#F5F7FA",
                    marginBottom: 12,
                    lineHeight: 1.3,
                  }}
                >
                  {step.title}
                </h4>
                <p style={{ fontSize: 14, color: "#4A5568", lineHeight: 1.6 }}>{step.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
