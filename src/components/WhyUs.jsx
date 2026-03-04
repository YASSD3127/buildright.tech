import FadeIn from "./FadeIn";

const REASONS = [
  {
    num: "01",
    title: "Experienced Full-Stack Team",
    desc: "Deep expertise across frontend, backend, mobile, and cloud — no outsourcing, no guesswork.",
  },
  {
    num: "02",
    title: "Transparent Communication",
    desc: "Weekly updates, clear documentation, and an open line at every stage of your project.",
  },
  {
    num: "03",
    title: "On-Time Delivery",
    desc: "We plan carefully and execute precisely. Deadlines aren't suggestions — they're commitments.",
  },
  {
    num: "04",
    title: "Scalable, Future-Proof Builds",
    desc: "Every system is architected to grow with your business. No shortcuts that come back to bite you.",
  },
];

export default function WhyUs() {
  return (
    <section
      style={{
        background: "#060F1E",
        padding: "100px 24px",
        borderTop: "1px solid #1A3A5C",
        borderBottom: "1px solid #1A3A5C",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <FadeIn>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <div className="section-label">Why BuildRight</div>
            <h2 className="section-title" style={{ fontSize: "clamp(32px, 4vw, 52px)" }}>
              Engineering done right, not just done
            </h2>
          </div>
        </FadeIn>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 32,
          }}
        >
          {REASONS.map((w, i) => (
            <FadeIn key={w.num} delay={i * 0.1}>
              <div
                style={{
                  padding: "32px 28px",
                  background: "#0A1A2F",
                  border: "1px solid #1A3A5C",
                  borderRadius: 12,
                }}
              >
                <div
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 11,
                    color: "#1F6FEB",
                    letterSpacing: "0.1em",
                    marginBottom: 16,
                  }}
                >
                  {w.num}
                </div>
                <h3
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 700,
                    fontSize: 20,
                    color: "#F5F7FA",
                    marginBottom: 12,
                  }}
                >
                  {w.title}
                </h3>
                <p style={{ fontSize: 15, color: "#94A3B8", lineHeight: 1.7 }}>{w.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
