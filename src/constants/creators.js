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

export const creators = [
  {
    id: "arman-gupta",
    platform: "instagram",
    name: "Armaan Gupta",
    handle: "@iitwitharmaan",
    niche: "Tech & Careers",
    location: "Chandigarh, India",
    image: armaanPhoto,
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
];
