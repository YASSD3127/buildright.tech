import { useState } from "react";
import FadeIn from "./FadeIn";
import { SERVICES } from "../data/services";

export default function Services() {
  const [activeService, setActiveService] = useState(null);

  return (
    <section id="Services" style={{ padding: "100px 24px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <FadeIn>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <div className="section-label">Services</div>
            <h2
              className="section-title"
              style={{ fontSize: "clamp(32px, 4vw, 52px)", marginBottom: 16 }}
            >
              Everything you need to ship great software
            </h2>
            <p style={{ color: "#94A3B8", fontSize: 18, maxWidth: 520, margin: "0 auto" }}>
              Six core disciplines. One team. Complete ownership of your project from day one.
            </p>
          </div>
        </FadeIn>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
            gap: 24,
          }}
        >
          {SERVICES.map((s, i) => (
            <FadeIn key={s.title} delay={i * 0.07}>
              <div
                className="card"
                style={{ padding: 32, cursor: "pointer", position: "relative", overflow: "hidden" }}
                onClick={() => setActiveService(activeService === i ? null : i)}
              >
                {/* Highlight glow */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    right: 0,
                    width: 80,
                    height: 80,
                    background:
                      "radial-gradient(circle at top right, rgba(31,111,235,0.08), transparent)",
                    borderRadius: "0 12px 0 0",
                  }}
                />

                <div style={{ fontSize: 36, marginBottom: 20 }}>{s.icon}</div>
                <h3
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 700,
                    fontSize: 20,
                    color: "#F5F7FA",
                    marginBottom: 12,
                  }}
                >
                  {s.title}
                </h3>
                <p style={{ color: "#94A3B8", fontSize: 15, lineHeight: 1.65, marginBottom: 20 }}>
                  {s.desc}
                </p>

                {/* Expanded content */}
                {activeService === i && (
                  <div style={{ borderTop: "1px solid #1A3A5C", paddingTop: 20, marginTop: 8 }}>
                    <div
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: 11,
                        color: "#3DD5F3",
                        letterSpacing: "0.08em",
                        marginBottom: 12,
                      }}
                    >
                      WHAT'S INCLUDED
                    </div>
                    <ul style={{ listStyle: "none", paddingLeft: 0, marginBottom: 16 }}>
                      {s.includes.map((item) => (
                        <li
                          key={item}
                          style={{
                            fontSize: 14,
                            color: "#94A3B8",
                            padding: "5px 0",
                            display: "flex",
                            alignItems: "center",
                            gap: 8,
                          }}
                        >
                          <span style={{ color: "#1F6FEB", fontSize: 10 }}>◆</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                    <p style={{ fontSize: 14, color: "#3DD5F3", fontStyle: "italic" }}>{s.why}</p>
                  </div>
                )}

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginTop: 16,
                  }}
                >
                  <span style={{ fontSize: 13, color: "#1F6FEB", fontWeight: 600 }}>
                    {activeService === i ? "Show less ↑" : "Learn more ↓"}
                  </span>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
