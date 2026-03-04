import "./styles/global.css";
import { useScrollSpy } from "./hooks/useScrollSpy";

import Header from "./components/Header";
import Hero from "./components/Hero";
import WhatWeDo from "./components/WhatWeDo";
import Services from "./components/Services";
import WhyUs from "./components/WhyUs";
import About from "./components/About";
import Portfolio from "./components/Portfolio";
import Process from "./components/Process";
import Testimonials from "./components/Testimonials";
import Pricing from "./components/Pricing";
import FAQ from "./components/FAQ";
import CTABanner from "./components/CTABanner";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function App() {
  const activeSection = useScrollSpy();

  return (
    <div style={{ background: "#0A1A2F", color: "#F5F7FA", overflowX: "hidden" }}>
      <Header activeSection={activeSection} scrollTo={scrollTo} />
      <Hero scrollTo={scrollTo} />
      <WhatWeDo />
      <Services />
      <WhyUs />
      <About />
      <Portfolio />
      <Process />
      <Testimonials />
      <Pricing scrollTo={scrollTo} />
      <FAQ />
      <CTABanner scrollTo={scrollTo} />
      <Contact />
      <Footer scrollTo={scrollTo} />
    </div>
  );
}
