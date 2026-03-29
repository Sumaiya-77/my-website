import React from "react";
import "./Policy.css";

const sections = [
  {
    title: "Information We Collect",
    content:
      "We collect personal information such as your name, email, phone number, and resume details when you use our services. We may also collect basic usage data like browser type and time spent on our website."
  },
  {
    title: "How We Use Your Information",
    content:
      "Your data is used to deliver personalized resume services, communicate updates, and improve user experience. We may also use your feedback to enhance our services."
  },
  {
    title: "Data Sharing Policy",
    content:
      "We do not sell your personal data. Your information may be shared with trusted team members or partners strictly for service delivery under confidentiality."
  },
  {
    title: "Cookies & Tracking",
    content:
      "We use cookies and tracking technologies to understand user behavior and improve website performance."
  },
  {
    title: "Data Security",
    content:
      "We follow industry-standard practices to protect your information. However, no online system is completely secure."
  },
  {
    title: "Your Rights",
    content:
      "You can request access, correction, or deletion of your personal data at any time by contacting us."
  },
  {
    title: "Policy Updates",
    content:
      "We may update this Privacy Policy from time to time. Changes will be reflected on this page."
  }
];

export default function Privacy() {
  return (
    <div className="policy-page">

      <div className="policy-header">
        <h1>Privacy Policy</h1>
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
          <p>If you have any questions regarding this Privacy Policy:</p>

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