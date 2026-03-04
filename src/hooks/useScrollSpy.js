import { useState, useEffect } from "react";
import { NAV_LINKS } from "../data/constants";

export function useScrollSpy() {
  const [activeSection, setActiveSection] = useState("Home");

  useEffect(() => {
    const handleScroll = () => {
      const sections = NAV_LINKS.map((n) => ({
        id: n,
        el: document.getElementById(n),
      })).filter((s) => s.el);

      const current = sections.find((s) => {
        const r = s.el.getBoundingClientRect();
        return r.top <= 120 && r.bottom >= 120;
      });

      if (current) setActiveSection(current.id);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return activeSection;
}
