

import React from "react";

const About = () => (
  <div style={{ padding: "2rem", fontFamily: "Arial, sans-serif", lineHeight: "1.8" }}>
    <h1 style={{ textAlign: "center", color: "#333", fontSize: "2.5rem", marginBottom: "1rem" }}>
      About Us
    </h1>
    <p style={{ textAlign: "center", maxWidth: "800px", margin: "0 auto", fontSize: "1.2rem" }}>
      Welcome to <strong>My Product Site</strong> – a modern platform built with 
      <span style={{ color: "#007bff" }}> React</span> and 
      <span style={{ color: "#28a745" }}> Node.js</span>.  
      We are dedicated to offering innovative, reliable, and high-quality products 
      that bring value to our customers worldwide.
    </p>

    {/* Company Story */}
    <section style={{ marginTop: "3rem" }}>
      <h2 style={{ color: "#444" }}>Our Story</h2>
      <p>
        Our journey began with a simple idea – to create a seamless product shopping 
        experience that combines modern technology with user-friendly design.  
        Over the years, we have evolved into a trusted platform where customers can 
        explore products, read reviews, and make purchases with confidence.
      </p>
    </section>

    {/* Mission & Vision */}
    <section style={{ marginTop: "3rem", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }}>
      <div style={{ background: "#f9f9f9", padding: "1.5rem", borderRadius: "10px" }}>
        <h2 style={{ color: "#007bff" }}>Our Mission</h2>
        <p>
          To deliver top-quality products with transparency, innovation, and 
          excellent customer support – making online shopping simple, fast, and secure.
        </p>
      </div>
      <div style={{ background: "#f1f1f1", padding: "1.5rem", borderRadius: "10px" }}>
        <h2 style={{ color: "#28a745" }}>Our Vision</h2>
        <p>
          To become a global leader in e-commerce solutions, empowering businesses 
          and customers with the latest technology and seamless experiences.
        </p>
      </div>
    </section>

    {/* Why Choose Us */}
    <section style={{ marginTop: "3rem" }}>
      <h2 style={{ color: "#444" }}>Why Choose Us?</h2>
      <ul style={{ listStyle: "circle", marginLeft: "1.5rem" }}>
        <li>✔️ Wide range of high-quality products</li>
        <li>✔️ Fast and secure checkout process</li>
        <li>✔️ Reliable customer support</li>
        <li>✔️ Built with modern web technologies (React + Node.js)</li>
      </ul>
    </section>

    {/* Meet Our Team */}
    <section style={{ marginTop: "3rem" }}>
      <h2 style={{ color: "#444" }}>Meet Our Team</h2>
      <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap", marginTop: "1rem" }}>
        <div style={{ flex: "1", minWidth: "200px", textAlign: "center", background: "#f9f9f9", padding: "1rem", borderRadius: "10px" }}>
          <img
            src="https://via.placeholder.com/150"
            alt="Team Member"
            style={{ borderRadius: "50%", marginBottom: "1rem" }}
          />
          <h3>Govind Bhardwaj</h3>
          <p>Founder & Developer</p>
        </div>
        <div style={{ flex: "1", minWidth: "200px", textAlign: "center", background: "#f9f9f9", padding: "1rem", borderRadius: "10px" }}>
          <img
            src="https://via.placeholder.com/150"
            alt="Team Member"
            style={{ borderRadius: "50%", marginBottom: "1rem" }}
          />
          <h3>Priya Sharma</h3>
          <p>UI/UX Designer</p>
        </div>
        <div style={{ flex: "1", minWidth: "200px", textAlign: "center", background: "#f9f9f9", padding: "1rem", borderRadius: "10px" }}>
          <img
            src="https://via.placeholder.com/150"
            alt="Team Member"
            style={{ borderRadius: "50%", marginBottom: "1rem" }}
          />
          <h3>Rahul Verma</h3>
          <p>Marketing Head</p>
        </div>
      </div>
    </section>

    {/* Closing */}
    <section style={{ marginTop: "3rem", textAlign: "center" }}>
      <h2 style={{ color: "#333" }}>Join Our Journey</h2>
      <p>
        At <strong>My Product Site</strong>, we believe in growth, innovation, and 
        customer happiness. Explore our products today and be part of our exciting journey! 🚀
      </p>
    </section>
  </div>
);

export default About;
