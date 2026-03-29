import React from "react";
import "./Footer.css";
import { FaLinkedinIn } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-wrapper">

        {/* Brand */}
        <div className="footer-brand">

          <h2>Hra Solutions</h2>

          <div className="footer-socials">

            <a
              href="https://www.linkedin.com/company/hra-solutions/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedinIn />
            </a>

            <a href="mailto:hrasolutionsitservices@gmail.com">
              <MdEmail />
            </a>

            <a
              href="https://wa.me/917569922967"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaWhatsapp />
            </a>

          </div>

        </div>

        {/* Quick Links */}
        <div className="footer-links">

          <h3>Quick Links</h3>

          <a href="/">Home</a>
          <a href="/services">Services</a>
          <a href="/contact">Contact Us</a>
          <a href="/checkout">Check Out</a>
          <a href="/support">Support Mentoring</a>

        </div>

        {/* Company */}
        <div className="footer-links">

          <h3>Company</h3>

          <a href="/terms">Terms & Conditions</a>
          <a href="/privacy">Privacy Policy</a>
          <a href="/refund">Cancellation & Refund</a>

        </div>

        {/* Contact */}
        <div className="footer-contact">

          <h3>Get in Touch</h3>

          <p>
            <MdEmail /> hrasolutionsitservices@gmail.com
          </p>

          <p>
            <FaWhatsapp /> +91 9505937294
          </p>

          <p>
            <FaLinkedinIn /> Connect on LinkedIn
          </p>

        </div>

      </div>

      <div className="footer-bottom">

        <div className="footer-divider"></div>

        <p>
          © {new Date().getFullYear()} Hra Solutions. All rights reserved.
        </p>

      </div>

    </footer>
  );
}