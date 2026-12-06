// ─────────────────────────────────────────────────────────────
//  Contact details used everywhere on the site.
//  Change them here once and every button updates.
// ─────────────────────────────────────────────────────────────

export const WHATSAPP_NUMBER = "917087528109"; // country code + number, no "+" or spaces
export const WHATSAPP_DISPLAY = "+91 70875 28109";
export const EMAIL = "creatorsdost5@gmail.com";
export const INSTAGRAM_URL = "https://www.instagram.com/creatorsdost/";

export const DEFAULT_MESSAGE = "Hello CreatorsDost, I would like to book a call.";

export const waLink = (message = DEFAULT_MESSAGE) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const mailLink = (subject = "Enquiry from website", body = "") =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;

export const navLinks = [
  { id: "services", title: "Services" },
  { id: "creators", title: "Creators" },
  { id: "pricing", title: "Pricing" },
  { id: "featured-reels", title: "Results" },
  { id: "testimonials", title: "Reviews" },
  { id: "faq", title: "FAQ" },
];
