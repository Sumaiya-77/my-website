import React from "react";
import "./Policy.css";

const sections = [
  {
    title: "Use of Services",
    content:
      "You agree to use our services only for lawful purposes and in compliance with applicable laws. Misuse, abuse, or unauthorized usage of our services is strictly prohibited.",
  },
  {
    title: "Intellectual Property",
    content:
      "All website content including text, graphics, branding, and service structures are the intellectual property of Hra Solutions and cannot be copied or reused without permission.",
  },
  {
    title: "Payment Terms",
    content:
      "All services require advance payment before work begins. Any additional customizations requested beyond the defined scope may incur additional charges.",
  },
  {
    title: "Service Delivery",
    content:
      "Delivery timelines vary depending on the selected service. Clients must provide accurate information and respond promptly to feedback requests.",
  },
  {
    title: "Limitation of Liability",
    content:
      "Hra Solutions does not guarantee interview calls or job placement. Our services are designed to enhance your professional profile and career opportunities.",
  },
  {
    title: "Third-Party Links",
    content:
      "Our website may contain links to external websites. We are not responsible for the privacy policies or content of these external websites.",
  },
  {
    title: "Termination",
    content:
      "We reserve the right to suspend or terminate services if these terms are violated or misused.",
  },
  {
    title: "Policy Updates",
    content:
      "These Terms & Conditions may be updated periodically. Users are encouraged to review them regularly.",
  },
];

export default function Terms() {
  return (
    <div className="policy-page">

      <div className="policy-header">
        <h1>Terms & Conditions</h1>
        <p>Hra Solutions © 2026</p>
      </div>

      <div className="policy-container">

        {sections.map((section, index) => (
          <div key={index} className="policy-card">
            <h2>{index + 1}. {section.title}</h2>
            <p>{section.content}</p>
          </div>
        ))}

        <div className="policy-card contact-card">
          <h2>Contact Us</h2>
          <p>If you have any questions about these Terms & Conditions:</p>

          <p>
            Email: 
            <a href="mailto:hrasolutionsitservices@gmail.com">
              hrasolutionsitservices@gmail.com
            </a>
          </p>

          <p>
            Phone:
            <a href="tel:+919505937294">
              +91 9505937294
            </a>
          </p>

        </div>

      </div>

    </div>
  );
}