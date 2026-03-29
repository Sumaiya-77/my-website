import ServiceTemplate from "./ServiceTemplate";

export default function WebExperiences() {
  return (
    <ServiceTemplate
      breadcrumb="High-Performance Web Experiences"
      title="High-Performance Web Experiences"
      subtitle="Fast, scalable, conversion-optimized websites built to perform."
      stats={[
        { value: "90+", label: "Page Speed Score" },
        { value: "2×", label: "Conversion Rate" },
        { value: "100%", label: "Mobile Optimized" },
      ]}
      services={[
        {
          title: "Landing Page Development",
          desc: "Conversion-focused landing pages.",
        },
        {
          title: "Portfolio Websites",
          desc: "Personal brand websites for professionals.",
        },
        {
          title: "Performance Optimization",
          desc: "Speed, SEO & technical optimization.",
        },
        {
          title: "UI/UX Design",
          desc: "Clean, modern and premium web interfaces.",
        },
      ]}
    />
  );
}