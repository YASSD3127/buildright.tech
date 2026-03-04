import { useState } from "react";
import FadeIn from "./FadeIn";

const CONTACT_INFO = [
  { label: "Email", value: "info@buildrighttech.com", icon: "✉" },
  { label: "Location", value: "Toronto , ON, Canada", icon: "📍" },
  { label: "Response Time", value: "Within 24 hours", icon: "⚡" },
];

const BUDGET_OPTIONS = [
  "Under $2,000",
  "$2,000 – $5,000",
  "$5,000 – $15,000",
  "$15,000 – $50,000",
  "$50,000+",
];

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", details: "", budget: "" });
  const [formSent, setFormSent] = useState(false);

  const handleSubmit = () => {
    if (formData.name && formData.email) setFormSent(true);
  };

  const handleReset = () => {
    setFormSent(false);
    setFormData({ name: "", email: "", details: "", budget: "" });
  };

  return (
    <section id="Contact" style={{ padding: "100px 24px" }}>
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: 64,
        }}
      >
        {/* Left: info */}
        <FadeIn>
          <div>
            <div className="section-label">Contact</div>
            <h2
              className="section-title"
              style={{ fontSize: "clamp(32px, 4vw, 52px)", marginBottom: 24 }}
            >
              Let's build something great.
            </h2>
            <p style={{ color: "#94A3B8", fontSize: 17, lineHeight: 1.7, marginBottom: 40 }}>
              Have a project in mind? We'd love to hear about it. Reach out and we'll get back to
              you within 24 hours.
            </p>

            <div style={{ display: "grid", gap: 24 }}>
              {CONTACT_INFO.map((item) => (
                <div key={item.label} style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      background: "rgba(31,111,235,0.12)",
                      border: "1px solid rgba(31,111,235,0.3)",
                      borderRadius: 8,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 18,
                      flexShrink: 0,
                    }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: 12,
                        color: "#4A5568",
                        textTransform: "uppercase",
                        letterSpacing: "0.06em",
                        marginBottom: 4,
                      }}
                    >
                      {item.label}
                    </div>
                    <div style={{ fontSize: 16, color: "#F5F7FA", fontWeight: 500 }}>
                      {item.value}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>

        {/* Right: form */}
        <FadeIn delay={0.15}>
          {formSent ? (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                height: "100%",
                gap: 20,
                padding: "60px 40px",
                background: "#0F2440",
                border: "1px solid #1A3A5C",
                borderRadius: 16,
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: 56 }}>✅</div>
              <h3
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 700,
                  fontSize: 26,
                  color: "#F5F7FA",
                }}
              >
                Message Sent!
              </h3>
              <p style={{ color: "#94A3B8", fontSize: 16 }}>
                Thanks for reaching out. We'll get back to you within 24 hours.
              </p>
              <button className="btn-outline" onClick={handleReset}>
                Send Another
              </button>
            </div>
          ) : (
            <div
              style={{
                background: "#0F2440",
                border: "1px solid #1A3A5C",
                borderRadius: 16,
                padding: 40,
              }}
            >
              <h3
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 700,
                  fontSize: 24,
                  color: "#F5F7FA",
                  marginBottom: 28,
                }}
              >
                Start a conversation
              </h3>

              <div style={{ display: "grid", gap: 16 }}>
                {/* Name + Email row */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                  <div>
                    <label
                      style={{
                        fontSize: 12,
                        color: "#4A5568",
                        display: "block",
                        marginBottom: 8,
                        textTransform: "uppercase",
                        letterSpacing: "0.06em",
                      }}
                    >
                      Name *
                    </label>
                    <input
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <label
                      style={{
                        fontSize: 12,
                        color: "#4A5568",
                        display: "block",
                        marginBottom: 8,
                        textTransform: "uppercase",
                        letterSpacing: "0.06em",
                      }}
                    >
                      Email *
                    </label>
                    <input
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                </div>

                {/* Project details */}
                <div>
                  <label
                    style={{
                      fontSize: 12,
                      color: "#4A5568",
                      display: "block",
                      marginBottom: 8,
                      textTransform: "uppercase",
                      letterSpacing: "0.06em",
                    }}
                  >
                    Project Details
                  </label>
                  <textarea
                    rows={5}
                    placeholder="Tell us about your project — what you need, your timeline, any technical requirements..."
                    value={formData.details}
                    onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                    style={{ resize: "vertical" }}
                  />
                </div>

                {/* Budget */}
                <div>
                  <label
                    style={{
                      fontSize: 12,
                      color: "#4A5568",
                      display: "block",
                      marginBottom: 8,
                      textTransform: "uppercase",
                      letterSpacing: "0.06em",
                    }}
                  >
                    Budget (optional)
                  </label>
                  <select
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                  >
                    <option value="">Select a range</option>
                    {BUDGET_OPTIONS.map((opt) => (
                      <option key={opt}>{opt}</option>
                    ))}
                  </select>
                </div>

                <button
                  className="btn-primary"
                  style={{ width: "100%", padding: "16px", fontSize: 16 }}
                  onClick={handleSubmit}
                >
                  Send Message →
                </button>
              </div>
            </div>
          )}
        </FadeIn>
      </div>
    </section>
  );
}
