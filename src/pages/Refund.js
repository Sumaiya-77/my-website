import React from "react";
import "./Policy.css";

const refundPoints = [
  {
    title: "Service Initiation",
    content:
      "Once you purchase a service, our team immediately begins working on your profile by understanding your requirements and career goals."
  },
  {
    title: "Initial Draft Policy",
    content:
      "After the initial draft is prepared and shared with you, it means our work has already started based on your inputs and requirements."
  },
  {
    title: "Refund Eligibility",
    content:
      "If you are not satisfied after receiving the initial draft, you are eligible for only a 50% refund since significant work has already been completed."
  },
  {
    title: "Revision Support",
    content:
      "We strongly recommend requesting revisions instead of cancellation. Our team will work closely with you to improve the document until you are satisfied."
  },
  {
    title: "Immediate Cancellation Request",
    content:
      "If you choose to cancel immediately after receiving the draft and do not want revisions, only 50% of the payment will be refunded."
  },
  {
    title: "No Refund Cases",
    content:
      "No refunds will be provided once the final version is delivered or after multiple revisions have already been completed."
  },
  {
    title: "Processing Time",
    content:
      "Eligible refunds will be processed within 5-7 business days via the original payment method."
  }
];

export default function Refund() {
  return (
    <div className="policy-page">

      <div className="policy-header">
        <h1>Cancellation & Refund Policy</h1>
        <p>Hra Solutions © 2026</p>
      </div>

      <div className="policy-container">

        {refundPoints.map((item, index) => (
          <div key={index} className="policy-card">
            <h2>{index + 1}. {item.title}</h2>
            <p>{item.content}</p>
          </div>
        ))}

        <div className="policy-card contact-card">
          <h2>Need Help?</h2>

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