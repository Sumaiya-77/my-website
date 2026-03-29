import React from "react";
import { Link } from "react-router-dom";
import "./ServicesSection.css";

const services = [
  {
    icon: "🎯",
    title: "Career Acceleration",
    desc: "Strategically crafted resumes, ATS optimization, and expert guidance.",
    count: "12 Services",
    path: "/career-acceleration",
  },
  {
    icon: "💼",
    title: "LinkedIn Authority Building",
    desc: "Turn your LinkedIn into a recruiter magnet.",
    count: "8 Services",
    path: "/linkedin-authority",
  },
  {
    icon: "🎨",
    title: "Brand Identity & Visual Impact",
    desc: "Modern branding & visual systems.",
    count: "4 Services",
    path: "/brand-identity",
  },
  {
    icon: "🎬",
    title: "Story-Driven Video Editing",
    desc: "High-impact video storytelling.",
    count: "4 Services",
    path: "/video-editing",
  },
  {
    icon: "📈",
    title: "Growth-Focused Digital Marketing",
    desc: "Data-backed marketing strategies.",
    count: "4 Services",
    path: "/digital-marketing",
  },
  {
    icon: "💻",
    title: "High-Performance Web Experiences",
    desc: "Fast, scalable, conversion-optimized websites.",
    count: "4 Services",
    path: "/web-experiences",
  },
];

export default function ServicesSection() {
  return (
    <section className="services-section">
      <div className="services-container">

        <h2 className="services-heading">
          We Don’t Just Offer Services <br />
          <span>We Engineer Career Growth</span>
        </h2>

        <div className="home-services-grid">
          {services.map((s, i) => (
            <Link
              key={i}
              to={s.path}
              className="home-service-card"
            >
              <div className="icon">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <span className="count">{s.count}</span>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}