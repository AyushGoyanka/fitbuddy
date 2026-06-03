// import React from "react";
// import Navbar from "../components/Navbar";
// import Footer from "../components/Footer";
// import "../styles/Pages.css";

// function Contact() {
//   return (
//     <>
//       <Navbar />

//       <div className="page">
//         <h1>Contact Us</h1>

//         <p>Email: fitness@gmail.com</p>
//         <p>Phone: +91 9876543210</p>
//       </div>

//       <Footer />
//     </>
//   );
// }

// export default Contact;




import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/Pages.css";

function Contact() {
  return (
    <>
      <Navbar />

      <div className="contact-page">
        <div className="contact-container">
          
          <h1>Contact Us</h1>
          <p className="subtitle">
            We’re here to help you with your fitness journey 💪
          </p>

          <div className="contact-grid">
            
            <div className="contact-card">
              <h3>📧 Email</h3>
              <p>fitness@gmail.com</p>
              <span>We reply within 24 hours</span>
            </div>

            <div className="contact-card">
              <h3>📞 Phone</h3>
              <p>+91 9876543210</p>
              <span>Mon - Sat (9 AM - 7 PM)</span>
            </div>

            <div className="contact-card">
              <h3>📍 Location</h3>
              <p>India</p>
              <span>Remote Support Available</span>
            </div>

          </div>

          <div className="contact-note">
            <h3>💡 Need Quick Help?</h3>
            <p>
              Use our dashboard chat or FAQ section for instant answers.
            </p>
          </div>

        </div>
      </div>

      <Footer />
    </>
  );
}

export default Contact;