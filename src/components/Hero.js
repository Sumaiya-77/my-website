import React from "react";
import "./Hero.css";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="hero-modern">

      {/* FLOATING PARTICLES */}
      <div className="particles">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </div>

      <div className="hero-container">

        {/* BADGES */}
        <div className="hero-badges fade-up">
          <span>#1 Career Services</span>
          <span>5000+ Success Stories</span>
        </div>

        {/* HEADING */}
        <h1 className="fade-up delay-1">
          Build a Career That{" "}
          <span className="gradient-text">Gets You</span>{" "}
          <span className="gradient-text-alt">Noticed</span>
        </h1>

        {/* SUBTEXT */}
        <p className="fade-up delay-2">
          Professional resume writing, ATS optimization, and personal branding
          to help you stand out and get hired faster.
        </p>

        {/* CTA */}
        <div className="hero-actions fade-up delay-3">
          <Link to="/services" className="btn primary">
            Explore Services
          </Link>
          <Link to="/contact" className="btn outline">
            Free Consultation
          </Link>
        </div>

        {/* STATS */}
        <div className="hero-stats fade-up delay-4">
          <div className="stat-card">
            <h3>5000+</h3>
            <p>Resumes Crafted</p>
          </div>
          <div className="stat-card highlight">
            <h3>99%</h3>
            <p>Client Satisfaction</p>
          </div>
          <div className="stat-card">
            <h3>24 hrs</h3>
            <p>Fast Delivery</p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
