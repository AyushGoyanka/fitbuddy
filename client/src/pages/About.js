import React from "react";
import "../styles/About.css";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import "../styles/Pages.css";

function About() {

  return (
    <>

      <Navbar />

      <div className="about-page">

        {/* HERO SECTION */}

        <div className="about-hero">

          <h1>About FitBuddy</h1>

          <p>
            Your trusted fitness partner for building strength,
            confidence and a healthier lifestyle.
          </p>

        </div>

        {/* MAIN ABOUT SECTION */}

        <div className="about-content">

          {/* LEFT TEXT */}

          <div className="about-text">

            <h2>Who We Are</h2>

            <p>
              FitBuddy is a modern fitness platform designed to help
              people achieve their health and fitness goals with
              proper guidance, motivation and workout programs.
            </p>

            <p>
              We believe fitness is not just about building muscles.
              It is about building confidence, discipline and a
              healthy lifestyle that improves your overall life.
            </p>

            <p>
              Whether you want to lose weight, gain muscles,
              improve stamina or stay active, FitBuddy provides
              expert support and modern fitness solutions for everyone.
            </p>

            <p>
              Our platform includes workout routines, fitness tracking,
              BMI calculation, nutrition guidance and professional
              trainers to keep you motivated every day.
            </p>

          </div>

          {/* RIGHT STATS */}

          <div className="about-boxes">

            <div className="about-card">
              <h3>5000+</h3>
              <p>Happy Members</p>
            </div>

            <div className="about-card">
              <h3>50+</h3>
              <p>Certified Trainers</p>
            </div>

            <div className="about-card">
              <h3>100+</h3>
              <p>Workout Programs</p>
            </div>

            <div className="about-card">
              <h3>24/7</h3>
              <p>Fitness Support</p>
            </div>

          </div>

        </div>

        {/* WHY CHOOSE US */}

        <div className="why-section">

          <h2>Why Choose FitBuddy?</h2>

          <div className="why-container">

            <div className="why-card">

              <h3>🏋️ Modern Equipment</h3>

              <p>
                Train with advanced fitness equipment designed
                for strength, endurance and performance.
              </p>

            </div>

            <div className="why-card">

              <h3>🥗 Nutrition Guidance</h3>

              <p>
                Get proper diet plans and nutrition guidance
                for faster and healthier results.
              </p>

            </div>

            <div className="why-card">

              <h3>💪 Expert Trainers</h3>

              <p>
                Our professional trainers guide and motivate
                you throughout your fitness journey.
              </p>

            </div>

          </div>

        </div>

      </div>

      <Footer />

    </>
  );
}

export default About;