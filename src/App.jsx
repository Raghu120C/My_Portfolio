import React from "react";

import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Work from "./pages/Work";
import Skills from "./pages/Skills";
import About from "./pages/About";
import Contact from "./pages/Contact";

import Footer from "./components/Footer";

const App = () => {
  return (
    <div className="min-h-screen">
      <Navbar />

      <main>
        <section id="home">
          <Home />
        </section>
        <section id="skills">
          <Skills />
        </section>
        <section id="work">
          <Work />
        </section>
        <section id="about">
          <About />
        </section>
        <section id="connect">
          <Contact />
        </section>
      </main>

      <Footer />

      <Analytics />
      <SpeedInsights />
    </div>
  );
};

export default App;
