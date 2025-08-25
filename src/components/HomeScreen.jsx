import React from "react";

export default function HomeScreen() {
  return (
    <div className="home-screen">
      <h1 className="greeting">Hello iPhone 👋</h1>
      <div className="app-grid">
        <div className="app-icon">📱</div>
        <div className="app-icon">📷</div>
        <div className="app-icon">🎵</div>
        <div className="app-icon">⚙️</div>
      </div>
    </div>
  );
}
