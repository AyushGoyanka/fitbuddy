import React from "react";
import "../styles/Testimonials.css";

function Testimonials() {
  return (
    <div className="testimonials">
      <h1>Success Stories</h1>

      <div className="testimonial-container">
        <div className="testimonial-card">
          <p>
            "This gym changed my life completely. Amazing trainers!"
          </p>
          <h3>- Rohan</h3>
        </div>

        <div className="testimonial-card">
          <p>
            "Best fitness website and workout programs."
          </p>
          <h3>- Sneha</h3>
        </div>
      </div>
    </div>
  );
}

export default Testimonials;