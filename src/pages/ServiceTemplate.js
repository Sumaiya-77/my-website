import React from "react";
import { Link } from "react-router-dom";
import "./ServiceTemplate.css";

export default function ServiceTemplate({
  breadcrumb,
  title,
  subtitle,
  stats = [],
  services = [],
  processSteps = [],
  extraCards = [],
}) {
  return (
    <div className="service-page">

      {/* Breadcrumb */}
      <div className="service-breadcrumb">
        <Link to="/">Home</Link>
        <span>›</span>
        <Link to="/services">Services</Link>
        <span>›</span>
        <strong>{breadcrumb}</strong>
      </div>

      {/* Hero */}
      <header className="service-hero">
        <h1>{title}</h1>
        <p>{subtitle}</p>

        {stats.length > 0 && (
          <div className="service-stats">
            {stats.map((stat, index) => (
              <div key={index} className="service-stat-box">
                <h2>{stat.value}</h2>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        )}
      </header>

      {/* Services */}
      {services.length > 0 && (
        <section className="service-section">
          <h2 className="service-section-title">What’s Included</h2>

          <div className="service-card-grid">
            {services.map((item, index) => (
              <div key={index} className="service-card">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>

                {/* ✅ FINAL WORKING BUTTON */}
               <a
  href="https://wa.me/917569922967"
  target="_blank"
  rel="noopener noreferrer"
  style={{
    display: "inline-block",
    background: "#7c4dff",
    padding: "12px 20px",
    borderRadius: "30px",
    color: "#fff",
    textDecoration: "none",
    marginTop: "10px",
    zIndex: 9999,
    position: "relative"
  }}
>
  Learn More
</a>

              </div>
            ))}
          </div>
        </section>
      )}

    </div>
  );
}