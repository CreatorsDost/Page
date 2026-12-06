// ─────────────────────────────────────────────────────────────
//  CREATOR ROSTER — edit this file to add your creators.
//
//  Each creator is one object. Copy a block, fill in the details,
//  and it shows up on the website automatically.
//
//  • instagramUrl: the creator's profile link (used by the ↗ button).
//  • image:        profile photo saved in src/assets/creators/ and
//                  imported at the top of this file. Leave "" for a
//                  placeholder. (Send Claude the Instagram link and it can
//                  save the photo + follower count for you.)
//  • heroImage:    bigger photo for the phone in the hero section.
//  • stats:        followers / avg. views — update these now and then,
//                  they don't refresh on their own.
//  • packages:     each creator has their own list — add, remove or
//                  rename freely. price can be "₹4,999" or "On request".
//  • isTemplate:   set to false once the card is filled in.
// ─────────────────────────────────────────────────────────────

// Profile photos saved from each creator's Instagram (Dec 2026).
import armaanPhoto from "../assets/creators/armaan.jpg";
import shwetaPhoto from "../assets/creators/shweta.jpg";
import manishPhoto from "../assets/creators/manish.jpg";
import hiteshPhoto from "../assets/creators/hitesh.jpg";
import harshitaPhoto from "../assets/creators/harshita.jpg";

// Bigger photos shown on the phone in the hero section (one per creator).
import armaanHero from "../assets/armaan.png";
import shwetaHero from "../assets/shweta.png";
import manishHero from "../assets/manish.png";
import hiteshHero from "../assets/hero/hitesh.jpg";
import harshitaHero from "../assets/hero/harshita.jpg";

export const creators = [
  {
    id: "arman-gupta",
    platform: "instagram",
    name: "Armaan Gupta",
    handle: "@iitwitharmaan",
    niche: "Tech & Careers",
    location: "Chandigarh, India",
    image: armaanPhoto,
    heroImage: armaanHero, // shown on the hero phone; leave out to skip
    instagramUrl: "https://www.instagram.com/iitwitharmaan",
    stats: { followers: "28.8K", avgViews: "25K–30K" }, // followers from Instagram, Dec 2026
    packages: [
      { name: "Dedicated Reel", price: "₹ —", detail: "Tech/career explainer featuring your product" },
      { name: "Integrated Mention", price: "₹ —", detail: "Brand placed inside a regular reel" },
      { name: "Story Set (3 frames)", price: "₹ —", detail: "With link sticker, 24 hrs" },
      { name: "Reel + 2 Stories", price: "₹ —", detail: "Launch bundle" },
    ],
    isTemplate: false,
  },
  {
    id: "shweta-arora",
    platform: "instagram",
    name: "Shweta Arora",
    handle: "@iit_shwetaaa28",
    niche: "Tech & Fashion",
    location: "Uttrakhand, India",
    image: shwetaPhoto,
    heroImage: shwetaHero, // shown on the hero phone; leave out to skip
    instagramUrl: "https://www.instagram.com/iit_shwetaaa28",
    stats: { followers: "30.5K", avgViews: "45K–50K" }, // followers from Instagram, Dec 2026
    packages: [
      { name: "Styling / Try-on Reel", price: "₹ —", detail: "Outfit or product showcase" },
      { name: "Story Set (3 frames)", price: "₹ —", detail: "With link sticker" },
      { name: "Carousel Post", price: "₹ —", detail: "Up to 5 styled photos" },
    ],
    isTemplate: false,
  },
  {
    id: "manish-gupta",
    platform: "instagram",
    name: "Manish Gupta",
    handle: "@manishgupta_motivation",
    niche: "Education & Motivation",
    location: "Chandigarh, India",
    image: manishPhoto,
    heroImage: manishHero, // shown on the hero phone; leave out to skip
    instagramUrl: "https://www.instagram.com/manishgupta_motivation",
    stats: { followers: "15.4K", avgViews: "15K–20K" }, // followers from Instagram, Dec 2026
    instagramUrl: "https://www.instagram.com/manishgupta_motivation",
    stats: { followers: "15.4K", avgViews: "15K–20K" }, // followers from Instagram, Dec 2026 — add avg. views
    packages: [
      { name: "Explainer Reel", price: "₹ —", detail: "App, course or product walkthrough for students" },
      { name: "Motivation Reel Mention", price: "₹ —", detail: "Brand woven into a NEET/JEE motivation reel" },
      { name: "Story with Link", price: "₹ —", detail: "Single frame, link sticker" },
      { name: "Reel + Story Combo", price: "₹ —", detail: "Best value for launches & admissions" },
    ],
    isTemplate: false,
  },
  {
    id: "hitesh",
    platform: "instagram",
    name: "Hitesh",
    handle: "@growithhitesh",
    niche: "College, Lifestyle & Motivation",
    location: "Gurugram, India",
    image: hiteshPhoto,
    heroImage: hiteshHero, // shown on the hero phone; leave out to skip
    instagramUrl: "https://www.instagram.com/growithhitesh/",
    stats: { followers: "17K", avgViews: "15K–20K" }, // followers from Instagram, Dec 2026
    packages: [
      { name: "Dedicated Reel", price: "₹ —", detail: "Reel featuring your product" },
      { name: "Story Set (3 frames)", price: "₹ —", detail: "With link sticker, 24 hrs" },
      { name: "Reel + Story Combo", price: "₹ —", detail: "Launch bundle" },
    ],
    isTemplate: false,
  },
  {
    id: "examhyphen",
    platform: "instagram",
    name: "Harshita Singh",
    handle: "@examhyphen",
    niche: "JEE, Boards & College",
    location: "India", // TODO: add city
    image: harshitaPhoto,
    heroImage: harshitaHero, // shown on the hero phone; leave out to skip
    instagramUrl: "https://www.instagram.com/examhyphen/",
    stats: { followers: "86.3K", avgViews: "30K–35K" }, // followers from Instagram, Dec 2026
    packages: [
      { name: "Explainer Reel", price: "₹ —", detail: "Course, app or book walkthrough for aspirants" },
      { name: "Story with Link", price: "₹ —", detail: "Single frame, link sticker" },
      { name: "Reel + Story Combo", price: "₹ —", detail: "Best value for launches & admissions" },
    ],
    isTemplate: false,
  },
];

// Normalises an Instagram link so "https://www.instagram.com/Name/" and
// "instagram.com/name?igsh=..." count as the same profile.
export const normalizeInstagramUrl = (url = "") =>
  url
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .split(/[?#]/)[0]
    .replace(/\/+$/, "");

// Finds the roster creator whose Instagram link matches, if any.
export const findCreatorByInstagram = (url) => {
  if (!url) return undefined;
  const key = normalizeInstagramUrl(url);
  return creators.find((c) => c.instagramUrl && normalizeInstagramUrl(c.instagramUrl) === key);
};
];
