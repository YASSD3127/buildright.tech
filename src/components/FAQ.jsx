import { useState } from "react";
import FadeIn from "./FadeIn";
import { FAQ_DATA } from "../data/content";

export default function FAQ() {
  const [activeFaq, setActiveFaq] = useState(null);

  return (
    <section
      id="FAQ"
      style={{
        background: "#060F1E",
        padding: "100px 24px",
        borderTop: "1px solid #1A3A5C",
      }}
    >
      <div style={{ maxWidth: 760, margin: "0 auto" }}>
        <FadeIn>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div className="section-label">FAQ</div>
            <h2 className="section-title" style={{ fontSize: "clamp(32px, 4vw, 52px)" }}>
              Common questions
            </h2>
          </div>
        </FadeIn>

        <div style={{ display: "grid", gap: 0 }}>
          {FAQ_DATA.map((f, i) => (
            <FadeIn key={i} delay={i * 0.05}>
              <div className="faq-item" style={{ padding: "24px 0" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    cursor: "pointer",
                    gap: 16,
                  }}
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                >
                  <h4
                    style={{
                      fontFamily: "'Syne', sans-serif",
                      fontWeight: 600,
                      fontSize: 18,
                      color: "#F5F7FA",
                      lineHeight: 1.4,
                    }}
                  >
                    {f.q}
                  </h4>
                  <span
                    style={{
                      color: "#1F6FEB",
                      fontSize: 22,
                      flexShrink: 0,
                      lineHeight: 1,
                      marginTop: 2,
                    }}
                  >
                    {activeFaq === i ? "−" : "+"}
                  </span>
                </div>

                {activeFaq === i && (
                  <p
                    style={{
                      fontSize: 15,
                      color: "#94A3B8",
                      lineHeight: 1.7,
                      marginTop: 16,
                      paddingRight: 32,
                    }}
                  >
                    {f.a}
                  </p>
                )}
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
