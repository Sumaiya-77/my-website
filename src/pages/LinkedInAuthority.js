import ServiceTemplate from "./ServiceTemplate";

export default function LinkedInAuthority() {
  return (
    <ServiceTemplate
      breadcrumb="LinkedIn Authority Building"
      title="LinkedIn Authority Building"
      subtitle="Turn your LinkedIn into a recruiter magnet."

      stats={[
        { value: "5×", label: "Profile Views" },
        { value: "3×", label: "Recruiter Messages" },
        { value: "60%", label: "Higher Visibility" },
      ]}

      services={[
        {
          title: "Profile Optimization",
          desc: "SEO-optimized LinkedIn profile aligned with recruiter search.",
        },
        {
          title: "Headline & About Revamp",
          desc: "High-converting branding copy tailored to your industry.",
        },
        {
          title: "Authority Content Strategy",
          desc: "Build credibility and strong industry presence.",
        },
        {
          title: "Banner & Visual Branding",
          desc: "Custom LinkedIn banner and positioning strategy.",
        },
        {
          title: "Experience Section Rewrite",
          desc: "Achievement-driven storytelling with measurable impact.",
        },
        {
          title: "Keyword Research & ATS Alignment",
          desc: "Industry-specific keyword integration for higher visibility.",
        },
        {
          title: "Engagement Growth Strategy",
          desc: "Connection, outreach & engagement blueprint.",
        },
        {
          title: "LinkedIn Algorithm Optimization",
          desc: "Profile tuned to perform better in LinkedIn search.",
        },
      ]}

      processSteps={[
        {
          title: "Profile Audit",
          desc: "Deep analysis of your LinkedIn visibility & performance gaps.",
        },
        {
          title: "Strategy Planning",
          desc: "Custom authority roadmap aligned to your career goals.",
        },
        {
          title: "Implementation",
          desc: "Professional rewriting and optimization of key sections.",
        },
        {
          title: "Monitoring & Growth",
          desc: "Continuous refinement for maximum recruiter engagement.",
        },
      ]}

      extraCards={[
        {
          title: "Recruiter Psychology Based",
          desc: "Optimized according to how recruiters search and filter.",
        },
        {
          title: "LinkedIn SEO Optimized",
          desc: "Strategically built to rank in LinkedIn search results.",
        },
        {
          title: "Conversion Focused",
          desc: "Designed to turn profile views into real recruiter messages.",
        },
      ]}
    />
  );
}