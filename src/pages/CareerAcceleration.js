import React from "react";
import { Link } from "react-router-dom";
import "./CareerAcceleration.css";

const services = [
  "Resume Writing",
  "Resume Revision",
  "Cover Letter Writing",
  "LinkedIn Profile Optimization",
  "Naukri Profile Optimization",
  "Indeed Profile Optimization",
  "ATS Optimization",
  "Career Consultation (1:1)",
  "Job Application Tracker Setup",
  "Mock Interview Preparation",
  "Portfolio Building (PDF / Web)",
  "Custom Resume Templates",
];

export default function CareerAcceleration() {
  return (
    <div className="career-page">

      {/* Breadcrumb */}
      <nav className="breadcrumb">
        <Link to="/">Home</Link>
        <span>›</span>
        <Link to="/services">Services</Link>
        <span>›</span>
        <span className="current">Career Acceleration</span>
      </nav>

      {/* Header */}
      <header className="career-header">
        <h1>Career Acceleration Services</h1>
        <p>
          End-to-end career solutions designed to help you get noticed,
          shortlisted, and hired faster.
        </p>

        <div className="career-stats">
          <div>
            <strong>10×</strong>
            <span>More Interviews</span>
          </div>
          <div>
            <strong>15–20%</strong>
            <span>Salary Growth</span>
          </div>
          <div>
            <strong>70%</strong>
            <span>Faster Hiring</span>
          </div>
        </div>
      </header>

      {/* Services */}
      <section className="career-section">
        <h2>What’s Included</h2>

        <div className="career-grid">
          {services.map((item, i) => (
            <div key={i} className="career-card">
              <h3>{item}</h3>
              <p>
                Expert-crafted service focused on real-world hiring outcomes
                and recruiter expectations.
              </p>

              {/* ✅ FINAL FIX */}
              <a
                href={`https://wa.me/917569922967?text=${encodeURIComponent(
                  `Hi HRA Solutions!,

I am interested in "${item}" service.

Can you please share more details?`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="learn-btn"
              >
                Learn More
              </a>

            </div>
          ))}
        </div>
      </section>

    </div>
  );
}