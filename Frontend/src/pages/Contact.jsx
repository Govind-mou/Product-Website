
import React from "react";

const Contact = () => (
  <div style={{ padding: "2rem", maxWidth: "900px", margin: "auto" }}>
    <h1 style={{ textAlign: "center", marginBottom: "1rem" }}>Contact Us</h1>
    <p style={{ textAlign: "center", fontSize: "1.1rem", marginBottom: "2rem" }}>
      We'd love to hear from you! Whether you have a question about our products, 
      services, pricing, or anything else, our team is ready to answer all your questions.
    </p>

    {/* Contact Details */}
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }}>
      <div style={{ background: "#f8f9fa", padding: "1.5rem", borderRadius: "10px" }}>
        <h2>Email Us</h2>
        <p>📧 govindbharadwaj297@gmail.com</p>
        <p>📧 bhardwajgovind220@gmail.com.com</p>
      </div>

      <div style={{ background: "#f8f9fa", padding: "1.5rem", borderRadius: "10px" }}>
        <h2>Call Us</h2>
        <p>📞 +91 7906974228</p>
        <p>📞 +91 9876543210</p>
      </div>

      <div style={{ background: "#f8f9fa", padding: "1.5rem", borderRadius: "10px" }}>
        <h2>Office Address</h2>
        <p>🏢 My Product Site Pvt. Ltd.</p>
        <p>132 Prem Nagar New Delhi, India</p>
        <p>Pin Code: 248007</p>
      </div>

      <div style={{ background: "#f8f9fa", padding: "1.5rem", borderRadius: "10px" }}>
        <h2>Follow Us</h2>
        <p>🌐 <a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a></p>
        <p>🌐 <a href="https://twitter.com" target="_blank" rel="noreferrer">Twitter</a></p>
        <p>🌐 <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a></p>
        <p>🌐 <a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a></p>
      </div>
    </div>

    {/* Contact Form */}
    <div style={{ marginTop: "3rem", background: "#f1f1f1", padding: "2rem", borderRadius: "10px" }}>
      <h2>Send Us a Message</h2>
      <form style={{ display: "grid", gap: "1rem", marginTop: "1rem" }}>
        <input type="text" placeholder="Your Name" style={{ padding: "0.8rem", borderRadius: "5px", border: "1px solid #ccc" }} />
        <input type="email" placeholder="Your Email" style={{ padding: "0.8rem", borderRadius: "5px", border: "1px solid #ccc" }} />
        <input type="text" placeholder="Subject" style={{ padding: "0.8rem", borderRadius: "5px", border: "1px solid #ccc" }} />
        <textarea placeholder="Your Message" rows="5" style={{ padding: "0.8rem", borderRadius: "5px", border: "1px solid #ccc" }}></textarea>
        <button type="submit" style={{ padding: "1rem", background: "#333", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" }}>
          Send Message
        </button>
      </form>
    </div>

    {/* Google Map */}
    <div style={{ marginTop: "3rem" }}>
      <h2>Find Us on Map</h2>
      <iframe
        title="Company Location"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224345.83924143572!2d77.06889959494795!3d28.52728034221451!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d019119cabc7d%3A0x4d1c4b31d44b1a9e!2sNew%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1688641745021!5m2!1sen!2sin"
        width="100%"
        height="400"
        style={{ border: 0, borderRadius: "10px", marginTop: "1rem" }}
        allowFullScreen=""
        loading="lazy"
      ></iframe>
    </div>
  </div>
);

export default Contact;

