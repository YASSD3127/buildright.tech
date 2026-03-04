import FadeIn from "./FadeIn";

export default function CTABanner({ scrollTo }) {
  return (
    <section
      style={{
        background: "linear-gradient(135deg, #1F6FEB, #1A5ED0)",
        padding: "80px 24px",
      }}
    >
      <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center" }}>
        <FadeIn>
          <h2
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 400,
              fontSize: "clamp(20px, 4vw, 38px)",
              color: "white",
              marginBottom: 16,
            }}
          >
            Ready to build something great?
          </h2>
          <p style={{ fontSize: 18, color: "rgba(255,255,255,0.8)", marginBottom: 36 }}>
            Tell us about your project — we'll get back to you within 24 hours.
          </p>
          <button
            style={{
              background: "white",
              color: "#1F6FEB",
              border: "none",
              padding: "16px 36px",
              borderRadius: 6,
              fontSize: 16,
              fontWeight: 700,
              cursor: "pointer",
              fontFamily: "inherit",
              transition: "transform 0.15s",
            }}
            onClick={() => scrollTo("Contact")}
            onMouseEnter={(e) => (e.target.style.transform = "translateY(-2px)")}
            onMouseLeave={(e) => (e.target.style.transform = "translateY(0)")}
          >
            Book a Free Consultation
          </button>
        </FadeIn>
      </div>
    </section>
  );
}
