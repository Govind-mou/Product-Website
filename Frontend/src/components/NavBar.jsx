


import React from 'react';
import { Link } from 'react-router-dom';
import { FaShoppingCart, FaHome, FaInfoCircle, FaEnvelope, FaTachometerAlt } from 'react-icons/fa';

const NavBar = () => {
  const linkStyle = {
    margin: "0 1rem",
    color: "#fff",
    textDecoration: "none",
    display: "flex",
    alignItems: "center",
  };

  const navStyle = {
    padding: "1rem 2rem",
    background: "linear-gradient(90deg, #4b6cb7, #182848)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
  };

  const menuStyle = {
    display: "flex",
    alignItems: "center",
  };

  const linkHover = {
    transition: "0.3s",
  };

  return (
    <nav style={navStyle}>
      {/* Logo */}
      <div style={{ color: "#fff", fontWeight: "bold", fontSize: "1.5rem" }}>
        MyProduct
      </div>

      {/* Links */}
      <div style={menuStyle}>
        <Link to="/" style={linkStyle}>
          <FaHome style={{ marginRight: "0.5rem" }} /> Home
        </Link>

        <Link to="/products" style={linkStyle}>
          <FaShoppingCart style={{ marginRight: "0.5rem" }} /> Products
        </Link>

        <Link to="/about" style={linkStyle}>
          <FaInfoCircle style={{ marginRight: "0.5rem" }} /> About
        </Link>

        <Link to="/contact" style={linkStyle}>
          <FaEnvelope style={{ marginRight: "0.5rem" }} /> Contact
        </Link>

        <Link to="/dashboard" style={linkStyle}>
          <FaTachometerAlt style={{ marginRight: "0.5rem" }} /> Dashboard
        </Link>
      </div>
    </nav>
  );
};

export default NavBar;
