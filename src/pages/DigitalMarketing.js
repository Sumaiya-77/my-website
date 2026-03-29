import ServiceTemplate from "./ServiceTemplate";

export default function DigitalMarketing() {
  return (
    <ServiceTemplate
      breadcrumb="Growth-Focused Digital Marketing"
      title="Growth-Focused Digital Marketing"
      subtitle="Data-backed marketing systems that generate leads and conversions."
      stats={[
        { value: "5×", label: "Lead Growth" },
        { value: "40%", label: "Conversion Boost" },
        { value: "ROI+", label: "Performance Driven" },
      ]}
      services={[
        {
          title: "Performance Marketing",
          desc: "ROI-focused Meta & Google Ads campaigns.",
        },
        {
          title: "Content Marketing",
          desc: "Strategic authority content for organic growth.",
        },
        {
          title: "Funnel Optimization",
          desc: "Landing pages optimized for maximum conversion.",
        },
        {
          title: "Analytics & Reporting",
          desc: "Data-driven tracking and monthly insights.",
        },
      ]}
    />
  );
}