import React, { useState } from "react";
import Header from "../User/Header";
// import Footer from "../User/Footer";
import "./Contact.css";
import axios from "axios";

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const token = "sWkH130Vmz9q0GBi"; // API token

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = {
      Name: e.target[0].value,
      Email: e.target[1].value,
      YourMessage: e.target[2].value,
    };

    try {
      await axios.post(
        "https://generateapi.techsnack.online/api/CommentsManagement",
        formData,
        { headers: { Authorization: token } }
      );
      setSubmitted(true);
      e.target.reset(); 

      setTimeout(() => setSubmitted(false), 5000);
    } catch (error) {
      console.log("Error submitting comment:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header />

      {/* Hero Section */}
      <div className="contact-hero">
        <img
          src="https://www.shutterstock.com/image-photo/using-laptop-show-icon-address-600nw-2521386695.jpg"
          alt="Contact Us"
          className="hero-img"
        />
        <div className="hero-overlay">
          <h1>Contact Us</h1>
          <p>We’d love to hear from you! Get in touch today.</p>
        </div>
      </div>

      {/* Contact Section */}
      <section className="contact-section">
        <div className="contact-container">
          {/* Left Info */}
          <div className="contact-info">
            <h2>Get in Touch</h2>
            <p>
              Have a question, feedback, or just want to say hello?  
              Reach out to us through the form or our details below.
            </p>
            <div className="info-box">
              <h4>📍 Address</h4>
              <p>123 Food Street, Flavour City</p>
            </div>
            <div className="info-box">
              <h4>📞 Phone</h4>
              <p>+91 98765 43210</p>
            </div>
            <div className="info-box">
              <h4>📧 Email</h4>
              <p>hello@tastetrove.com</p>
            </div>
          </div>

          {/* Right Form */}
          <div className="contact-form">
            <h2>Send us a Message</h2>
            <form onSubmit={handleSubmit}>
              <input type="text" placeholder="Your Name" required />
              <input type="email" placeholder="Your Email" required />
              <textarea placeholder="Your Message" rows="5" required></textarea>
              <button type="submit" disabled={loading}>
                {loading ? "Submitting..." : "Send Message"}
              </button>
            </form>

            {/* Success Message */}
            {submitted && (
              <div className="success-message">
                ✅ Your comment has been submitted for review.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* <Footer /> */}
    </>
  );
};

export default Contact;
