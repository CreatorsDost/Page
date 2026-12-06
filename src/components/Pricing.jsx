import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiCheck, FiChevronDown } from "react-icons/fi";
import { motion } from "framer-motion";
import { FiCheck } from "react-icons/fi";
import { SectionHeading } from "./ui";
import { waLink } from "../constants/site";

const pricingTiers = [
  {
    name: "Starter",
    monthlyPrice: "₹3,999",
    originalPrice: "₹5,000",
    ctaText: "Get Started",
    features: [
      "1 Personal Brand Strategy Session (45 mins)",
      "Niche Selection & Positioning",
      "Profile Audit (Instagram/LinkedIn)",
      "Monthly Content Strategy",
      "20 Research-Based Content Ideas",
      "4 High-Converting Scripts",
      "Hook & CTA Optimization",
      "Recording Guidelines",
      "1 Revision Per Script",
      "WhatsApp Support",
    ],
  },
  {
    name: "Growth",
    monthlyPrice: "₹7,999",
    originalPrice: "₹10,000",
    ctaText: "Start Growing",
    isPopular: true,
    features: [
      "Detailed Competitor Research",
      "40 Personalized Content Ideas",
      "8 Viral Scripts",
      "Up to 4 Professionally Edited Reels",
      "Premium Captions",
      "Hashtag & SEO Optimization",
      "Content Calendar",
      "Thumbnail Suggestions",
      "Monthly Analytics Report",
      "2 Strategy Calls / Month",
      "Priority WhatsApp Support",
    ],
  },
  {
    name: "Premium",
    monthlyPrice: "₹14,999",
    originalPrice: "₹17,000",
    ctaText: "Get Premium",
    bestFor: "Your Complete Personal Branding Team",
    features: [
      "Complete Brand Positioning",
      "Unlimited Content Research",
      "60 Personalized Content Ideas",
      "12 Premium Scripts",
      "Up to 8 Professionally Edited Reels",
      "LinkedIn Content Repurposing (8 posts)",
      "Carousel Content Ideas",
      "YouTube Shorts Strategy",
      "Personal Website Consultation",
      "Advanced Analytics Dashboard",
      "Monthly Growth Roadmap",
      "Weekly Strategy Calls",
      "Priority Delivery",
      "Dedicated Account Manager",
    ],
  },
];

// Features shown before the "See all" toggle on each plan card.
const VISIBLE_FEATURES = 5;

const Feature = ({ f, isPopular }) => (
  <li className="flex items-start gap-3 text-sm text-white/75">
    <span
      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
        isPopular ? "bg-primary text-white" : "bg-mint/[0.15] text-mint"
      }`}
    >
      <FiCheck className="h-3 w-3" />
    </span>
    {f}
  </li>
);

const PricingCard = ({ tier, index }) => {
  const { name, monthlyPrice, originalPrice, ctaText, isPopular, features, bestFor } = tier;
  const [expanded, setExpanded] = useState(false);
  const shown = features.slice(0, VISIBLE_FEATURES);
  const extra = features.slice(VISIBLE_FEATURES);

const PricingCard = ({ tier, index }) => {
  const { name, monthlyPrice, originalPrice, ctaText, isPopular, features, bestFor } = tier;
  return (
    <motion.div
      initial={{ opacity: 0, y: 60, rotateX: 12 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformPerspective: 1200 }}
      className={`relative flex h-full flex-col rounded-[2rem] p-6 transition-transform duration-300 sm:p-8 md:hover:-translate-y-2 ${
      whileHover={{ y: -10 }}
      style={{ transformPerspective: 1200 }}
      className={`relative flex h-full flex-col rounded-[2rem] p-7 sm:p-8 ${
        isPopular
          ? "bg-gradient-to-b from-primary/25 via-plum to-plum shadow-glow-lg ring-2 ring-primary/60 lg:-my-4 lg:py-12"
          : "gradient-border border border-white/10 bg-plum"
      }`}
    >
      {isPopular && (
        <span className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gradient-brand px-4 py-1.5 text-xs font-bold uppercase tracking-wider shadow-glow">
          Most Popular ⭐
        </span>
      )}

      <h3 className="font-display text-2xl font-bold">{name}</h3>
      {bestFor && <p className="mt-1 text-sm text-secondary">{bestFor}</p>}

      <div className="mt-6">
        <span className="text-sm text-white/40 line-through">{originalPrice}</span>
        <div className="flex items-baseline gap-2">
          <span className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">{monthlyPrice}</span>
          <span className="font-display text-5xl font-extrabold tracking-tight">{monthlyPrice}</span>
          <span className="text-white/50">/month</span>
        </div>
      </div>

      <a
        href={waLink(`Hello CreatorsDost, I'm interested in the ${name} plan (${monthlyPrice}/month).`)}
        target="_blank"
        rel="noopener noreferrer"
        className={`mt-7 w-full ${isPopular ? "btn-primary" : "btn-ghost"}`}
      >
        {ctaText}
      </a>

      <p className="mb-4 mt-8 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/[0.45]">Includes</p>
      <ul className="space-y-3">
        {shown.map((f) => (
          <Feature key={f} f={f} isPopular={isPopular} />
        ))}
      </ul>
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.ul
            className="space-y-3 overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <li aria-hidden="true" className="h-0" />
            {extra.map((f) => (
              <Feature key={f} f={f} isPopular={isPopular} />
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
      {extra.length > 0 && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          className="mt-5 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-secondary hover:text-white"
        >
          {expanded ? "Show less" : `See all ${features.length} features`}
          <FiChevronDown className={`transition-transform duration-300 ${expanded ? "rotate-180" : ""}`} />
        </button>
      )}
        {features.map((f) => (
          <li key={f} className="flex items-start gap-3 text-sm text-white/75">
            <span
              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                isPopular ? "bg-primary text-white" : "bg-mint/[0.15] text-mint"
              }`}
            >
              <FiCheck className="h-3 w-3" />
            </span>
            {f}
          </li>
        ))}
      </ul>
    </motion.div>
  );
};

const Pricing = () => (
  <section id="pricing" className="relative py-20 sm:py-28">
    <div className="pointer-events-none absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[140px]" />
    <div className="container-x relative">
      <SectionHeading
        eyebrow="Personal Branding Plans"
        title="Simple, Transparent"
        highlight="Pricing."
        subtitle="Choose the perfect plan for your growth stage and scale with confidence."
      />
      <div className="grid items-start gap-8 md:grid-cols-3 md:gap-6 lg:gap-8">
      <div className="grid items-stretch gap-6 md:grid-cols-3 lg:gap-8">
        {pricingTiers.map((t, i) => (
          <PricingCard key={t.name} tier={t} index={i} />
        ))}
      </div>
    </div>
  </section>
);

export default Pricing;
