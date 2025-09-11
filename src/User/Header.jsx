import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Header.css";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  const navLinks = [
    { label: "Home", url: "/" },
    { label: "Recipes", url: "/recipes" },
    { label: "Categories", url: "/categories" },
    { label: "Popular", url: "/popular" },
    { label: "Blog", url: "/blog" },
    { label: "Contact", url: "/contact" },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? "scrolled" : ""}`}>
      <div className="header-container">
        <Link to="/" className="logo">
          TasteTrove
        </Link>

        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          {navLinks.map((link, idx) => (
            <Link
              to={link.url}
              key={idx}
              className="nav-item"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
              <span className="underline"></span>
            </Link>
          ))}

          {/* Mobile Admin Login button */}
          <div
            className="admin-login-btn mobile-login"
            onClick={() => {
              navigate("/login");
              setMenuOpen(false);
            }}
          >
            Admin Login
          </div>
        </nav>

        {/* Desktop Admin Login button */}
        <div
          className="admin-login-btn desktop-login"
          onClick={() => navigate("/login")}
        >
          Login
        </div>

        <div
          className="menu-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? "✖" : "☰"}
        </div>
      </div>
    </header>
  );
};

export default Header;
