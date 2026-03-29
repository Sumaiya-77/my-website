import ServiceTemplate from "./ServiceTemplate";

export default function VideoEditing() {
  return (
    <ServiceTemplate
      breadcrumb="Story-Driven Video Editing"
      title="Story-Driven Video Editing"
      subtitle="High-impact video storytelling designed to grow your brand."
      stats={[
        { value: "3×", label: "Engagement Boost" },
        { value: "2×", label: "Watch Time" },
        { value: "48hrs", label: "Fast Delivery" },
      ]}
      services={[
        {
          title: "Short-Form Editing",
          desc: "Reels, Shorts & TikTok optimized for viral growth.",
        },
        {
          title: "YouTube Editing",
          desc: "Retention-focused storytelling with hooks & pacing.",
        },
        {
          title: "LinkedIn Video Strategy",
          desc: "Authority-building professional content editing.",
        },
        {
          title: "Motion Graphics & Subtitles",
          desc: "Modern captions & animations to boost retention.",
        },
      ]}
    />
  );
}