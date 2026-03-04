import { NAV_LINKS } from "../data/constants";

const FOOTER_COLS = [
  {
    title: "Navigation",
    links: ["Home", "About", "Services", "Portfolio", "Process", "Contact"],
  },
  {
    title: "Services",
    links: [
      "Custom Software",
      "Web Development",
      "Mobile Apps",
      "UI/UX Design",
      "Support",
      "Consulting",
    ],
  },
  {
    title: "Contact",
    links: ["info@buildrighttech.com", "Fort Frances, ON", "Response: 24hrs"],
  },
];

export default function Footer({ scrollTo }) {
  return (
    <footer
      style={{
        background: "#060F1E",
        borderTop: "1px solid #1A3A5C",
        padding: "60px 24px 32px",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 40,
            marginBottom: 48,
          }}
        >
          {/* Brand column */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <div
                style={{
                  width: 34,
                  height: 34,
                  background: "linear-gradient(135deg, #1F6FEB, #3DD5F3)",
                  borderRadius: 7,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <span
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 800,
                    fontSize: 16,
                    color: "white",
                  }}
                >
                  B
                </span>
              </div>
              <span
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 700,
                  fontSize: 16,
                  color: "#F5F7FA",
                }}
              >
                BuildRight Technologies
              </span>
            </div>
            <p style={{ fontSize: 14, color: "#4A5568", lineHeight: 1.7 }}>
              Smart solutions. Solid engineering. Fort Frances, ON.
            </p>
          </div>

          {/* Link columns */}
          {FOOTER_COLS.map((col) => (
            <div key={col.title}>
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 11,
                  color: "#3DD5F3",
                  letterSpacing: "0.1em",
                  marginBottom: 16,
                }}
              >
                {col.title.toUpperCase()}
              </div>
              <div style={{ display: "grid", gap: 10 }}>
                {col.links.map((l) => (
                  <span
                    key={l}
                    style={{
                      fontSize: 14,
                      color: "#4A5568",
                      cursor: "pointer",
                      transition: "color 0.2s",
                    }}
                    onMouseEnter={(e) => (e.target.style.color = "#94A3B8")}
                    onMouseLeave={(e) => (e.target.style.color = "#4A5568")}
                    onClick={() => {
                      const sec = NAV_LINKS.find((n) =>
                        l.toLowerCase().includes(n.toLowerCase())
                      );
                      if (sec) scrollTo(sec);
                    }}
                  >
                    {l}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: "1px solid #1A3A5C",
            paddingTop: 24,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 16,
          }}
        >
          <span style={{ fontSize: 13, color: "#4A5568" }}>
            © {new Date().getFullYear()} BuildRight Technologies. All rights reserved.
          </span>
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 12,
              color: "#1A3A5C",
            }}
          >
            Built with precision.
          </span>
        </div>
      </div>
    </footer>
  );
}
