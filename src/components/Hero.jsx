import React from "react";
import "../App.css";

export default function Hero() {
  return (
    <section className="hero">
      <h1>iPhone 15 Pro</h1>
      <p>Titanium. So strong. So light. So Pro.</p>
      <div className="cta">
        <button className="btn">Learn more</button>
        <button className="btn secondary">Buy</button>
      </div>
    </section>
  );
}
