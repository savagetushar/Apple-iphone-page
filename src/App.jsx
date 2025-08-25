import React from "react";
import StatusBar from "./components/StatusBar";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import PromoGrid from "./components/PromoGrid";
import TechSpecs from "./components/TechSpecs";
import Gallery from "./components/Gallery";
import Footer from "./components/Footer";

import "./App.css";

export default function App() {
  return (
    <div className="iphone-frame">
      <StatusBar />
      <Navbar />
      <main>
        <Hero />
        <PromoGrid />
        <TechSpecs />
        <Gallery />
      </main>
      <Footer />
    </div>
  );
}
