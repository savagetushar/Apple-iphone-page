import React from "react";
import SectionTitle from "./SectionTitle";
import "../App.css";

export default function TechSpecs() {
  return (
    <section className="techspecs">
      <SectionTitle title="Tech Specs" />
      <ul>
        <li>A17 Pro chip</li>
        <li>48MP Main Camera</li>
        <li>Up to 29 hours video playback</li>
        <li>USB-C with USB 3 support</li>
      </ul>
    </section>
  );
}
