import React from "react";
import SectionTitle from "./SectionTitle";
import "../App.css";

export default function Gallery() {
  return (
    <section className="gallery">
      <SectionTitle title="Gallery" subtitle="Experience iPhone in detail" />
      <div className="gallery-grid">
        <img src="https://www.apple.com/v/iphone-15-pro/b/images/overview/hero/hero__gnfk5g59t0qe_large_2x.jpg" alt="iPhone 15" />
        <img src="https://www.apple.com/v/iphone-15-pro/b/images/overview/cameras/cameras__bx0qcn6i6a9y_large_2x.jpg" alt="iPhone Camera" />
        <img src="https://www.apple.com/v/iphone-15-pro/b/images/overview/design/design__e7m0n6g3n4ya_large_2x.jpg" alt="iPhone Design" />
      </div>
    </section>
  );
}
