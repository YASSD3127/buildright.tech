import FadeIn from "./FadeIn";

const ABOUT_CARDS = [
  {
    label: "Our Mission",
    text: "To build reliable, high-quality digital solutions that empower businesses to operate smarter and faster.",
  },
  {
    label: "Our Approach",
    text: "We listen first, design with purpose, build with precision, and support long after launch.",
  },
  {
    label: "Our Values",
    text: "Quality. Transparency. Accountability. Innovation. These aren't slogans — they're how we work.",
  },
];

export default function About() {
  return (
    <section id="About" style={{ padding: "100px 24px" }}>
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: 64,
          alignItems: "center",
        }}
      >
        <FadeIn>
          <div>
            <div className="section-label">About Us</div>
            <h2
              className="section-title"
              style={{ fontSize: "clamp(32px, 4vw, 52px)", marginBottom: 24 }}
            >
              Building software the right way.
            </h2>
            <p style={{ color: "#94A3B8", fontSize: 17, lineHeight: 1.75, marginBottom: 24 }}>
              BuildRight Technologies is a team of engineers, designers, and problem-solvers based
              in Toronto, ON — dedicated to creating reliable digital solutions for businesses
              that demand quality.
            </p>
            <p style={{ color: "#94A3B8", fontSize: 17, lineHeight: 1.75 }}>
              Our mission: to deliver high-quality software that helps businesses operate smarter,
              faster, and more efficiently.
            </p>
            <div
              style={{
                marginTop: 40,
                padding: "24px 28px",
                background: "#0F2440",
                border: "1px solid #1A3A5C",
                borderRadius: 12,
                borderLeft: "4px solid #1F6FEB",
              }}
            >
              <p
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 600,
                  fontSize: 18,
                  color: "#F5F7FA",
                  fontStyle: "italic",
                  lineHeight: 1.5,
                }}
              >
                "We build software that works — clean, scalable, and tailored to your needs."
              </p>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.15}>
          <div style={{ display: "grid", gap: 20 }}>
            {ABOUT_CARDS.map((item) => (
              <div
                key={item.label}
                className="card"
                style={{ padding: "24px 28px" }}
              >
                <div
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 11,
                    color: "#3DD5F3",
                    letterSpacing: "0.08em",
                    marginBottom: 10,
                  }}
                >
                  {item.label.toUpperCase()}
                </div>
                <p style={{ fontSize: 15, color: "#94A3B8", lineHeight: 1.65 }}>{item.text}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
