

import React from "react";
import { Link } from "react-router-dom";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer style={{ background: "#222", color: "#fff", padding: "2rem 1rem" }}>
      <div style={{ display: "flex", justifyContent: "space-around", flexWrap: "wrap", marginBottom: "2rem" }}>
        {/* Pages Section */}
        <div>
          <h3 style={{ marginBottom: "1rem" }}>Pages</h3>
          <ul style={{ listStyle: "none", padding: 0 }}>
            <li><Link to="/" style={{ color: "#fff", textDecoration: "none" }}>Home</Link></li>
            <li><Link to="/dashboard" style={{ color: "#fff", textDecoration: "none" }}>Dashboard</Link></li>
            <li><Link to="/products" style={{ color: "#fff", textDecoration: "none" }}>Products</Link></li>
            <li><Link to="/about" style={{ color: "#fff", textDecoration: "none" }}>About</Link></li>
            <li><Link to="/contact" style={{ color: "#fff", textDecoration: "none" }}>Contact</Link></li>
          </ul>
        </div>

        {/* Social Media Section */}
        <div>
          <h3 style={{ marginBottom: "1rem" }}>Follow Us</h3>
          <div style={{ display: "flex", gap: "1rem", fontSize: "1.5rem" }}>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" style={{ color: "#fff" }}>
              <FaFacebook />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" style={{ color: "#fff" }}>
              <FaTwitter />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style={{ color: "#fff" }}>
              <FaInstagram />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" style={{ color: "#fff" }}>
              <FaLinkedin />
            </a>
          </div>
        </div>

        {/* Contact Section */}
        <div>
          <h3 style={{ marginBottom: "1rem" }}>Contact</h3>
          <p>Email: govindbharadwaj297@gmail.com</p>
          <p>Phone: +91 7906974228</p>
        </div>
      </div>

      <div style={{ textAlign: "center", borderTop: "1px solid #444", paddingTop: "1rem" }}>
        &copy; 2025 My Product Site. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;

