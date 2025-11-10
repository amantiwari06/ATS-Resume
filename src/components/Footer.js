import React from "react";
import "./Footer.css";
import { FaInstagram, FaFacebook, FaTwitter, FaWhatsapp } from "react-icons/fa";

function Footer() {
  return (
    <footer id="contact" className="footer">
      <h3>Contact Us</h3>
      <div className="social-icons">
        <FaInstagram />
        <FaFacebook />
        <FaTwitter />
        <FaWhatsapp />
      </div>
      <p><strong>© Ayushi Singh</strong></p>
    </footer>
  );
}

export default Footer;
