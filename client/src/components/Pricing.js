import React from "react";
import "../styles/Pricing.css";

function Pricing() {
  return (
    <div className="pricing">
      <h1>Membership Plans</h1>

      <div className="pricing-container">
        <div className="price-card">
          <h2>Basic</h2>
          <h3>₹999/month</h3>
          <p>Gym Access</p>
        </div>

        <div className="price-card premium">
          <h2>Premium</h2>
          <h3>₹1999/month</h3>
          <p>Gym + Personal Trainer</p>
        </div>

        <div className="price-card">
          <h2>Elite</h2>
          <h3>₹2999/month</h3>
          <p>All Features Included</p>
        </div>
      </div>
    </div>
  );
}

export default Pricing;