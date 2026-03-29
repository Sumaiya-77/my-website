import React from "react";
import "./About.css";

const About = () => {
return ( <div className="contact-page">

  {/* HERO */}
  <section className="contact-hero">
    <h1>Let’s Talk About Your Career</h1>
    <p>
      Whether you need a resume rewrite, LinkedIn optimization, or full
      career branding our experts are here to help.
    </p>
  </section>


  {/* CONTACT SECTION */}
  <section className="contact-section">

    {/* FORM */}
    <div className="contact-form-box">

      <h2>Send a Message</h2>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          alert("Message sent successfully!");
        }}
      >

        <input type="text" placeholder="Your Name" required />

        <input type="email" placeholder="Your Email" required />

        <textarea
          placeholder="Tell us about your requirement..."
          rows="5"
          required
        />

        <button type="submit">Send Message</button>

      </form>

    </div>


    {/* CONTACT INFO */}
    <div className="contact-info">

      <div className="info-card">
        <h3>Email</h3>
        <p>
          <a href="mailto: hrasolutionsitservices@gmail.com ">
             hrasolutionsitservices@gmail.com

          </a>
        </p>
      </div>

      <div className="info-card">
        <h3>Phone</h3>
        <p>
          <a href="tel:+919505937294">+91 9505937294</a><br />
          <a href="tel:+917569922967">+91 75699 22967</a>
        </p>
      </div>

      <div className="info-card">
        <h3>LinkedIn</h3>
        <p>
          <a
            href="https://www.linkedin.com/company/hra-solutions/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Connect on LinkedIn
          </a>
        </p>
      </div>

    </div>

  </section>


  {/* MAP SECTION */}
  <section className="map-section">

    <h2>Our Location</h2>

    <div className="map-wrapper">

      <iframe
  title="location"
  src="https://www.bing.com/maps/embed?h=420&w=900&cp=12.9716~77.5946&lvl=11&typ=d&sty=r&src=SHELL&FORM=MBEDV8"
  allowFullScreen
></iframe>

    </div>

  </section>

</div>

);
};

export default About;
