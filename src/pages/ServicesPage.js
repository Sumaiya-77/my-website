import React from "react";
import { Link } from "react-router-dom";
import "./ServicesPage.css";

export default function ServicesPage() {
  return (
    <div className="packages-page">

      {/* HERO */}
      <section className="packages-hero">
        <h1>Career Growth Packages</h1>
        <p>
          Choose the right package to accelerate your career and stand out
          in today’s competitive job market.
        </p>
      </section>

      {/* PACKAGES */}
      <section className="packages-section">

        {/* BASIC */}
        <div className="package-card">
          <h2>Basic Package</h2>
          <p className="package-sub">Perfect for Freshers & Entry-Level</p>

          <ul>
            <li>✔ Professional Resume Writing</li>
            <li>✔ ATS Optimized Formatting</li>
            <li>✔ Cover Letter Included</li>
          </ul>

          <Link to="/contact" className="package-btn">
            Get Started →
          </Link>
        </div>

        {/* STANDARD */}
        <div className="package-card highlighted">
          <h2>Standard Package</h2>
          <p className="package-sub">For Professionals Seeking Growth</p>

          <ul>
            <li>✔ Resume Writing</li>
            <li>✔ Cover Letter</li>
            <li>✔ LinkedIn Profile Optimization</li>
            <li>✔ Keyword Research & ATS Alignment</li>
          </ul>

          <Link to="/contact" className="package-btn">
            Choose Standard →
          </Link>
        </div>

        {/* PREMIUM */}
        <div className="package-card">
          <h2>Premium Package</h2>
          <p className="package-sub">Complete Career Authority Setup</p>

          <ul>
            <li>✔ Resume Writing</li>
            <li>✔ Cover Letter</li>
            <li>✔ LinkedIn Optimization</li>
            <li>✔ Portfolio Website Creation</li>
            <li>✔ Personal Branding Strategy</li>
            <li>✔ 1:1 Career Consultation</li>
          </ul>

          <Link to="/contact" className="package-btn">
            Go Premium →
          </Link>
        </div>

      </section>

      {/* PROCESS */}
      <section className="process-section">
        <h2>How We Build Your Resume</h2>

        <div className="process-steps">
          <div className="step">
            <h3>1. Career Discovery</h3>
            <p>
              We understand your experience, goals, and target roles.
            </p>
          </div>

          <div className="step">
            <h3>2. Strategic Positioning</h3>
            <p>
              We craft achievement-driven content aligned with recruiter psychology.
            </p>
          </div>

          <div className="step">
            <h3>3. ATS Optimization</h3>
            <p>
              Keywords integrated to pass screening systems successfully.
            </p>
          </div>

          <div className="step">
            <h3>4. Final Delivery</h3>
            <p>
              Polished, modern, high-impact resume delivered within 24–48 hours.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}