import FadeIn from "./FadeIn";

export default function Hero({ scrollTo }) {
  return (
    <section
      id="Home"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        position: "relative",
        paddingTop: 72,
        overflow: "hidden",
      }}
    >
      {/* Background dot grid */}
      <div
        className="grid-dots"
        style={{ position: "absolute", inset: 0, opacity: 0.4, pointerEvents: "none" }}
      />

      {/* Geometric circles */}
      <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
        <div
          style={{
            borderRadius: "50%",
            position: "absolute",
            border: "1px solid rgba(31,111,235,0.12)",
            width: 600,
            height: 600,
            top: -200,
            right: -200,
          }}
        />
        <div
          style={{
            borderRadius: "50%",
            position: "absolute",
            border: "1px solid rgba(31,111,235,0.12)",
            width: 300,
            height: 300,
            bottom: 100,
            left: -100,
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "30%",
            right: "8%",
            width: 480,
            height: 480,
            background: "radial-gradient(circle, rgba(31,111,235,0.12) 0%, transparent 70%)",
            borderRadius: "50%",
          }}
        />
      </div>

      {/* Content */}
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "80px 24px",
          position: "relative",
          zIndex: 1,
          width: "100%",
        }}
      >
        <div style={{ maxWidth: 680 }}>
          {/* Location tag */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
            <div style={{ width: 40, height: 2, background: "#1F6FEB" }} />
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 13,
                color: "#3DD5F3",
                letterSpacing: "0.1em",
              }}
            >
              Toronto, ON · EST. 2020
            </span>
          </div>

          <h1
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 400,
              fontSize: "clamp(42px, 6vw, 76px)",
              lineHeight: 1.05,
              color: "#F5F7FA",
              marginBottom: 28,
            }}
          >
            Smart solutions.
            <br />
            <span style={{ color: "#1F6FEB" }}>Solid engineering.</span>
          </h1>

          <p
            style={{
              fontSize: 20,
              color: "#94A3B8",
              lineHeight: 1.7,
              marginBottom: 40,
              maxWidth: 520,
            }}
          >
            We design and build high-quality software, apps, and websites tailored to your exact
            needs — delivered on time, every time.
          </p>

          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <button
              className="btn-primary"
              style={{ fontSize: 16, padding: "16px 32px" }}
              onClick={() => scrollTo("Contact")}
            >
              Start Your Project
            </button>
            <button
              className="btn-outline"
              style={{ fontSize: 16, padding: "15px 32px" }}
              onClick={() => scrollTo("Portfolio")}
            >
              View Our Work
            </button>
          </div>

          {/* Stats */}
          <div style={{ display: "flex", gap: 40, marginTop: 56, flexWrap: "wrap" }}>
            {[
              ["Full-Stack", "Expertise"],
              ["On-Time", "Delivery"],
              ["End-to-End", "Solutions"],
            ].map(([a, b]) => (
              <div key={a}>
                <div
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 800,
                    fontSize: 28,
                    color: "#1F6FEB",
                  }}
                >
                  {a}
                </div>
                <div
                  style={{
                    fontSize: 13,
                    color: "#4A5568",
                    letterSpacing: "0.05em",
                    textTransform: "uppercase",
                  }}
                >
                  {b}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
