import { useState } from "react";
import { NAV_LINKS } from "../data/constants";

export default function Header({ activeSection, scrollTo }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (section) => {
    scrollTo(section);
    setMenuOpen(false);
  };

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: "rgba(10,26,47,0.92)",
        backdropFilter: "blur(16px)",
        borderBottom: "1px solid #1A3A5C",
        height: 72,
      }}
    >
      {/* Desktop bar */}
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 24px",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <div
          style={{ display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }}
          onClick={() => handleNav("Home")}
        >
          <div
            style={{
              width: 38,
              height: 38,
              background: "linear-gradient(135deg, #1F6FEB, #3DD5F3)",
              borderRadius: 8,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 18, color: "white" }}>
              B
            </span>
          </div>
          <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 18, color: "#F5F7FA" }}>
            BuildRight<span style={{ color: "#1F6FEB" }}> Technologies</span>
          </span>
        </div>

        {/* Desktop nav */}
        <nav className="hide-mobile" style={{ display: "flex", gap: 28, alignItems: "center" }}>
          {NAV_LINKS.map((n) => (
            <span
              key={n}
              className={`nav-link ${activeSection === n ? "active" : ""}`}
              onClick={() => handleNav(n)}
            >
              {n}
            </span>
          ))}
        </nav>

        <button
          className="btn-primary hide-mobile"
          style={{ padding: "10px 20px", fontSize: 13 }}
          onClick={() => handleNav("Contact")}
        >
          Start Your Project
        </button>

        {/* Hamburger */}
        <button
          className="show-mobile"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ background: "none", border: "none", color: "#F5F7FA", fontSize: 24, cursor: "pointer" }}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          style={{
            background: "#0F2440",
            borderTop: "1px solid #1A3A5C",
            padding: "16px 24px",
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          {NAV_LINKS.map((n) => (
            <span key={n} className="nav-link" onClick={() => handleNav(n)}>
              {n}
            </span>
          ))}
          <button className="btn-primary" onClick={() => handleNav("Contact")}>
            Start Your Project
          </button>
        </div>
      )}
    </header>
  );
}
