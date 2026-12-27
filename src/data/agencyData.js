export const AGENCY_INFO = {
  name: "Marketing Things",
  contacts: {
    phone: "+91 8483088511",
    phoneDisplay: "+91 8483088511",
    whatsappUrl:
      "https://wa.me/918483088511?text=Hi%20Marketing%20Things%20Team%2C%20I%20would%20like%20to%20discuss%20growing%20my%20business%20with%20your%20performance%20marketing%20services.",
    location: "India & Worldwide Services",
  },
};

export const getWhatsAppUrl = (message) =>
  `https://wa.me/918483088511?text=${encodeURIComponent(message)}`;

export const SERVICES = [
  {
    id: "meta-ads",
    title: "Meta Ads",
    subtitle: "High-Conversion Facebook & Instagram Acquisition",
    summary:
      "Precision-engineered paid social campaigns engineered to extract maximum return on ad spend (ROAS) and flood your pipeline with verified leads.",
    badge: "Primary Growth Engine",
    deliverables: [
      "Deep audience cohort research & competitor ad reverse-engineering",
      "Dynamic creative testing (Hooks, problem-solution angles, offers)",
      "Full pixel, Conversions API (CAPI) & server-side event tracking",
      "Aggressive scaling frameworks without CPA fatigue",
      "Daily bid management & weekly transparent reporting",
    ],
    idealFor:
      "E-commerce, Local Businesses, Real Estate, Clinics & High-Ticket B2B",
  },
  {
    id: "google-ads",
    title: "Google Ads",
    subtitle: "High-Intent Search, YouTube & PMax Campaigns",
    summary:
      "Capture high-intent buyers at the exact moment they search for your solution. Scaled Search, YouTube, and Performance Max funnels built for maximum ROAS.",
    badge: "High-Intent Acquisition",
    deliverables: [
      "High-intent commercial keyword clustering & negative keyword filtering",
      "Search, Display, YouTube & Performance Max campaign architecture",
      "Server-side conversion tracking & Google Analytics 4 integration",
      "Ad copy testing, callout extensions & quality score optimization",
      "Weekly bid & budget scaling with transparent ROAS reporting",
    ],
    idealFor:
      "Local Services, E-commerce, High-Ticket B2B, Real Estate & Healthcare",
  },
  {
    id: "website-development",
    title: "Website Development",
    subtitle: "Fast, Bespoke & High-Converting Digital Hubs",
    summary:
      "Modern web platforms built from the ground up to present authority, load under 1.5 seconds, and convert casual visitors into qualified paying clients.",
    badge: "Authority & Credibility",
    deliverables: [
      "Custom responsive architecture tailored to your brand identity",
      "Conversion-focused user journey & psychological trigger placement",
      "Core Web Vitals optimization (100% mobile responsive)",
      "Direct WhatsApp, CRM, and automated lead capture integration",
      "SEO-ready semantic structure & high security",
    ],
    idealFor:
      "Brands looking to establish market dominance and build long-term trust",
  },
  {
    id: "video-editing",
    title: "Video Editing",
    subtitle: "High-Retention Short-Form & Cinematic Ad Creatives",
    summary:
      "Video is the undisputed king of engagement. We turn raw footage into high-retention Reels, Shorts, and direct-response video ads that hook viewers in the first 3 seconds.",
    badge: "Viral Engagement",
    deliverables: [
      "Fast-paced short-form reels & shorts with dynamic subtitles",
      "Direct-response video sales letters (VSLs) & founder brand videos",
      "Pattern interrupts, b-roll sync, sound design & sound effects",
      "Ad creative iterations (multiple opening hooks for ad spend testing)",
      "Aspect ratio formatting for Instagram, Facebook & YouTube",
    ],
    idealFor:
      "Founders, coaches, local businesses, and modern e-commerce brands",
  },
];
