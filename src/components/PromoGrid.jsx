import React from "react";
import "../App.css";

export default function PromoGrid() {
  return (
    <section className="promo-grid">
      <div className="promo-item">
        <h2>iPhone 15</h2>
        <p>Dynamic Island. A magical way to interact with iPhone.</p>
      </div>
      <div className="promo-item">
        <h2>Apple Watch</h2>
        <p>Smarter. Brighter. Mightier.</p>
      </div>
      <div className="promo-item">
        <h2>MacBook Pro</h2>
        <p>Supercharged by M3.</p>
      </div>
      <div className="promo-item">
        <h2>iPad Pro</h2>
        <p>Unbelievably thin. Incredibly powerful.</p>
      </div>
    </section>
  );
}
