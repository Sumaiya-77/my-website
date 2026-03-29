import React from "react";
import "./Support.css";

export default function Support() {

  const whatsapp =
    "https://wa.me/917569922967?text=Hello%20HRA%20Solutions,%20I%20am%20interested%20in%201:1%20mentoring.";

  return (
    <div className="support-container">

      {/* HERO */}

      <section className="support-hero">

        <h1>
          Professional <span>1:1 Mentoring</span> & Job Support
        </h1>

        <p>
          Learn directly from industry experience. We guide aspiring
          <b> UI Developers, Frontend Engineers and Full-Stack Developers </b>
          to become job-ready professionals.
        </p>

      </section>


      {/* MENTORING OPTIONS */}

      <section className="mentoring-grid">

        {/* UI Developer */}

        <div className="mentoring-card">

          <h2>UI / Frontend Developer Mentoring</h2>

          <ul>
            <li>HTML5, CSS3, JavaScript fundamentals</li>
            <li>Modern UI Development using React.js</li>
            <li>Responsive design & component architecture</li>
            <li>GitHub workflow & version control</li>
            <li>Real-world portfolio project building</li>
            <li>Interview preparation & job application strategy</li>
            <li>Freelancing guidance & client handling</li>
            <li>Resume optimization for UI Developer roles</li>
          </ul>

          <div className="duration">
            Duration: <b>2 Months</b>
          </div>

        </div>


        {/* FULL STACK */}

        <div className="mentoring-card highlight">

          <span className="badge">Most Popular</span>

          <h2>Full-Stack Developer Mentoring</h2>

          <ul>
            <li>Frontend development with React.js</li>
            <li>Node.js & Express backend development</li>
            <li>MongoDB database design</li>
            <li>Authentication & API integration</li>
            <li>Full-stack project architecture</li>
            <li>Deployment using modern cloud tools</li>
            <li>Freelancing project workflow</li>
            <li>Technical interview preparation</li>
            <li>Job-ready full-stack portfolio project</li>
          </ul>

          <div className="duration">
            Duration: <b>3.5 Months</b>
          </div>

        </div>

      </section>


      {/* COMPANY COLLABORATION */}

      <section className="collaboration">

        <h2>Company Collaboration & Tech Partnerships</h2>

        <p>
          HRA Solutions actively collaborates with companies,
          startups, and tech professionals to build strong
          development teams and future opportunities.
        </p>

        <div className="collaboration-grid">

          <div className="collab-card">
            <h3>Hiring Partnerships</h3>
            <p>
              Companies looking for trained UI and Full-Stack
              developers can collaborate with us to hire
              skilled candidates.
            </p>
          </div>

          <div className="collab-card">
            <h3>Tech Collaboration</h3>
            <p>
              We welcome partnerships with tech companies
              interested in mentoring programs,
              product development, and growth initiatives.
            </p>
          </div>

          <div className="collab-card">
            <h3>Future Growth Network</h3>
            <p>
              Our mission is to build a network of
              developers and companies collaborating
              together for long-term innovation.
            </p>
          </div>

        </div>

      </section>


      {/* CTA */}

      <section className="support-cta">

        <h2>Start Your Mentoring Journey</h2>

        <p>
          Book a personalized mentoring session and accelerate your
          journey to becoming a professional developer.
        </p>

        <a href={whatsapp} target="_blank" rel="noreferrer">
          <button>Start Mentoring</button>
        </a>

      </section>

    </div>
  );
}