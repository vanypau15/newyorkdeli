import React from "react";
import { FaInstagram, FaFacebook, FaTiktok } from "react-icons/fa";
import "../styles/Footer.css";

function Footer() {
  return (
    <div className="footer">
      <div className="socialMedia">
        <p>Follow us on Social Media</p>
        <a
          href="https://www.instagram.com/newyorkdeli2.1/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaInstagram />
        </a>

        <a
          href="https://facebook.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaFacebook />
        </a>

        <a
          href="https://tiktok.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaTiktok />
        </a>
      </div>

      
      <p>© 2024 New York Deli. All rights reserved.</p>
    </div>
  );
}

export default Footer;