import FadeIn from "./FadeIn";

const PILLARS = ["Custom Software", "Web & Mobile", "UI/UX Design", "Consulting"];

export default function WhatWeDo() {
  return (
    <section
      style={{
        background: "#060F1E",
        padding: "80px 24px",
        borderTop: "1px solid #1A3A5C",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(900px, 1fr))",
          gap: 32,
          alignItems: "center",
        }}
      >
        <FadeIn>
          <div>
            <div className="section-label">What We Do</div>
            <h2
              className="section-title"
              style={{ fontSize: "clamp(26px, 3vw, 36px)", marginBottom: 26 }}
            >
              End-to-end development for businesses of all sizes
            </h2>
            <p style={{ color: "#94A3B8", lineHeight: 1.7 }}>
              From concept to launch, we turn your ideas into reliable, scalable digital products.
            </p>
          </div>
        </FadeIn>

        {PILLARS.map((s, i) => (
          <FadeIn key={s} delay={i * 0.08}>
            <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
              <div
                style={{
                  width: 4,
                  height: 40,
                  background: "#1F6FEB",
                  borderRadius: 2,
                  flexShrink: 0,
                  marginTop: 4,
                }}
              />
              <div>
                <div
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 700,
                    fontSize: 18,
                    color: "#F5F7FA",
                    marginBottom: 6,
                  }}
                >
                  {s}
                </div>
                <div style={{ fontSize: 14, color: "#4A5568" }}>
                  Built with precision and delivered with clarity.
                </div>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
