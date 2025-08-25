import React from "react";
import "../App.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo"> iPhone</div>
      <ul className="nav-links">
        <li>Store</li>
        <li>Mac</li>
        <li>iPad</li>
        <li>iPhone</li>
        <li>Watch</li>
        <li>Support</li>
      </ul>
    </nav>
  );
}
