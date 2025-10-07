import React from "react";
import { BsLinkedin, BsTelegram, BsTwitter } from "react-icons/bs";
import "./Footer.css";

function FooterSec() {
  const navLinks = ["Home", "Recipes", "Categories", "Blog", "Contact","Login"];
  const socialIcons = [
    { icon: <BsTwitter />, href: "https://x.com/login" },
    { icon: <BsTelegram />, href: "https://web.telegram.org/a/" },
    { icon: <BsLinkedin />, href: "https://in.linkedin.com/" },
  ];

  return(
    <footer className="footer">
      <div className="footer-container">
        {/* Brand */}
        <div className="footer-box">
          <h1 className="footer-logo">TasteTrove</h1>
          <p className="footer-desc">
            Discover, cook, and share amazing recipes with{" "}
            <span className="highlight">TasteTrove</span> — your food journey starts here.
          </p>
        </div>

        {/* Explore */}
        <div className="footer-box">
          <h3 className="footer-title">Explore</h3>
          <div className="footer-links">
            {navLinks.map((link, i) => (
              <a key={i} href={`/${link.toLowerCase()}`} className="footer-link">
                {link}
              </a>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div className="footer-box">
          <h3 className="footer-title">Contact Us</h3>
          <a href="mailto:hello@tastetrove.com" className="contact-email">
            hello@tastetrove.com
          </a>
          <p className="contact-email">+1-234-567-8900</p>
          <p className="contact-email">King’s Avenue, UK</p>
        </div>

        {/* Social */}
        <div className="footer-box">
          <h3 className="footer-title">Follow Us</h3>
          <div className="social-icons">
            {socialIcons.map((item, idx) => (
              <a
                key={idx}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="social-icon"
              >
                {item.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} <span className="brand">TasteTrove</span>. All rights reserved.
      </div>
    </footer>
  );
}

export default FooterSec;
