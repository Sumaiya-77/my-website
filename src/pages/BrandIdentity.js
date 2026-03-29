import ServiceTemplate from "./ServiceTemplate";

export default function BrandIdentity() {
  return (
    <ServiceTemplate
      breadcrumb="Brand Identity & Visual Impact"
      title="Brand Identity & Visual Impact"
      subtitle="Modern branding systems that elevate credibility and trust."
      stats={[
        { value: "3×", label: "Brand Recall" },
        { value: "2×", label: "Engagement" },
        { value: "100%", label: "Professional Identity" },
      ]}
      services={[
        {
          title: "Logo & Visual System",
          desc: "Complete brand identity design aligned with your positioning.",
        },
        {
          title: "LinkedIn & Resume Branding",
          desc: "Consistent visual identity across all platforms.",
        },
        {
          title: "Brand Strategy",
          desc: "Clarity in positioning, tone, and messaging.",
        },
        {
          title: "Social Media Visual Kit",
          desc: "Templates for consistent and premium content.",
        },
      ]}
    />
  );
}