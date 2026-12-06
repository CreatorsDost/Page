import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FiCheck, FiArrowUpRight } from "react-icons/fi";
import { SectionHeading, Reveal } from "./ui";
import { waLink } from "../constants/site";

const sides = [
  {
    tag: "For Brands",
    title: "Find the right creators. Launch campaigns that convert.",
    image:
      "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=1200&q=80",
    points: [
      "Hand-picked Instagram creators that match your audience",
      "Campaign planning, briefs & script approvals",
      "Transparent creator packages and pricing",
      "Performance reports after every campaign",
    ],
    cta: "Hire Creators",
    message: "Hello CreatorsDost, I'm a brand and I'd like to collaborate with your creators.",
  },
  {
    tag: "For Creators",
    title: "Focus on creating. We handle the business side.",
    image:
      "https://images.unsplash.com/photo-1611162616475-46b635cb6868?auto=format&fit=crop&w=1200&q=80",
    points: [
      "Brand deals and collaborations brought to you",
      "Negotiation, contracts & timely payments",
      "Content strategy to grow your reach",
      "A dedicated manager on WhatsApp",
    ],
    cta: "Join Our Roster",
    message: "Hello CreatorsDost, I'm a creator and I'd like to join your roster.",
  },
];

const SideCard = ({ side, index }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  return (
    <Reveal delay={index * 0.15} className="h-full">
      <div
        ref={ref}
        className="gradient-border group flex h-full flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-plum shadow-card"
      >
        <div className="relative h-56 overflow-hidden bg-gradient-to-br from-primary/40 via-plum-2 to-accent/40 sm:h-64">
          <motion.img
            src={side.image}
            alt=""
            loading="lazy"
            style={{ y: imgY }}
            className="absolute inset-0 h-[125%] w-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105"
            onError={(e) => (e.currentTarget.style.display = "none")}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-plum via-plum/30 to-transparent" />
          <span className="absolute left-5 top-5 rounded-full bg-ink/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-secondary backdrop-blur">
            {side.tag}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-6 sm:p-8">
          <h3 className="font-display text-2xl font-bold leading-tight sm:text-[1.7rem]">{side.title}</h3>
          <ul className="mt-6 space-y-3">
            {side.points.map((p) => (
              <li key={p} className="flex items-start gap-3 text-white/75">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/[0.15] text-primary">
                  <FiCheck className="h-3 w-3" />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <a
            href={waLink(side.message)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary group/btn mt-8 self-start"
          >
            {side.cta}
            <FiArrowUpRight className="transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
          </a>
        </div>
      </div>
    </Reveal>
  );
};

const Management = () => (
  <section id="about" className="relative py-20 sm:py-28">
    <div className="pointer-events-none absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]" />
    <div className="container-x relative">
      <SectionHeading
        eyebrow="Media Management"
        title="One team for brands"
        highlight="& creators."
        subtitle="CreatorsDost is a creator-first media management company. We grow personal brands, manage Instagram creators, and connect them with brands that fit."
      />
      <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
        {sides.map((s, i) => (
          <SideCard key={s.tag} side={s} index={i} />
        ))}
      </div>
    </div>
  </section>
);

export default Management;
