import React, { useState } from "react";
import "./Checkout.css";

const CheckOut = () => {

  const [currency, setCurrency] = useState("INR");

  const whatsappNumber = "917569922967";

  const services = [
    {
      name: "ATS Friendly Resume + Cover Letter",
      priceINR: "₹5,500",
      priceUSD: "$100",
    },
    {
      name: "ATS Friendly Resume (Only)",
      priceINR: "₹4,000",
      priceUSD: "$60",
    },
    {
      name: "Complete Career Package",
      desc: "Resume + Cover Letter + LinkedIn",
      priceINR: "₹6,500",
      priceUSD: "$150",
      highlight: true,
    },
    {
      name: "Job Portfolio",
      priceINR: "₹7,000",
      priceUSD: "$200",
    },
    {
      name: "HRA Complete Career Package",
      desc: "All Services Included",
      priceINR: "₹12,500",
      priceUSD: "$300",
    },
  ];

  const handlePackageClick = (service) => {

    const price =
      currency === "INR"
        ? service.priceINR
        : service.priceUSD;

    const message = `Hello HRA Solutions,

I am interested in this package:

Package: ${service.name}
Price: ${price}

Please guide me with the next steps.`;

    const whatsappURL =
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");
  };

  return (

    <div className="checkout-container">

      <div className="checkout-wrapper">

        <h1 className="checkout-title">Checkout</h1>

        <p className="checkout-subtitle">
          Choose the service that fits your career growth.
        </p>

        {/* PROCESS */}

        <div className="process-grid">

          <div className="process-card">
            <h3>1️⃣ Choose Service</h3>
            <p>Select the service matching your goal.</p>
          </div>

          <div className="process-card">
            <h3>2️⃣ Make Payment</h3>
            <p>Secure payment via UPI, Cards or PayPal.</p>
          </div>

          <div className="process-card">
            <h3>3️⃣ Expert Assigned</h3>
            <p>A specialist will start working.</p>
          </div>

          <div className="process-card">
            <h3>4️⃣ Delivery</h3>
            <p>Receive your optimized resume.</p>
          </div>

        </div>

        {/* CURRENCY */}

        <div className="currency-toggle">

          <button
            className={currency === "INR" ? "active" : ""}
            onClick={() => setCurrency("INR")}
          >
            ₹ INR
          </button>

          <button
            className={currency === "USD" ? "active" : ""}
            onClick={() => setCurrency("USD")}
          >
            $ USD
          </button>

        </div>

        {/* PRICING */}

        <div className="pricing-grid">

          {services.map((service, index) => (

            <div
              key={index}
              className={`pricing-card ${service.highlight ? "highlight" : ""}`}
            >

              {service.highlight &&
                <span className="badge">Most Popular</span>
              }

              <h3>{service.name}</h3>

              {service.desc && (
                <p className="desc">{service.desc}</p>
              )}

              <h2 className="price">
                {currency === "INR"
                  ? service.priceINR
                  : service.priceUSD}
              </h2>

              <button
                className="select-btn"
                onClick={() => handlePackageClick(service)}
              >
                Select Package
              </button>

            </div>

          ))}

        </div>

        {/* CONTACT */}

        <div className="checkout-contact">

          <h3>Need Help?</h3>

          <p>
            Email:
            <a href="mailto:hrasolutionsitservices@gmail.com">
              hrasolutionsitservices@gmail.com
            </a>
          </p>

          <p>
            Phone:
            <a href="tel:+917569922967">
              +91 75699 22967
            </a>
          </p>

          <small>
            After selecting your service our team will contact you.
          </small>

        </div>

      </div>

    </div>
  );
};

export default CheckOut;