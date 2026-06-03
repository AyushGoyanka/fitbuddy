import React from "react";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import BMI from "../components/BMI";
import Trainers from "../components/Trainers";
import Pricing from "../components/Pricing";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      {/* <Features /> */}
      <BMI />
      <Trainers />
      <Pricing />
      <Testimonials />
      <Footer />
    </>
  );
}

export default Home;