import { motion } from "framer-motion";
import { SectionHeading, stagger, fadeUp } from "./ui";

const features = [
  {
    id: "research",
    icon: "🔎",
    title: "Research",
    description: "Comprehensive niche, audience, and competitor research to build a winning growth strategy.",
  },
  {
    id: "content-strategy",
    icon: "📈",
    title: "Content Strategy",
    description: "Personalized content plans based on your niche and audience.",
  },
  {
    id: "editing-support",
    icon: "🎬",
    title: "Editing Support",
    description: "Professional short-form editing for Reels and Shorts.",
  },
  {
    id: "viral-ideas",
    icon: "💡",
    title: "Viral Content Ideas",
    description: "Weekly high-performing content ideas with strong hooks.",
  },
  {
    id: "growth-consulting",
    icon: "🚀",
    title: "Growth Consulting",
    description: "Monthly strategy sessions to improve reach and engagement.",
  },
  {
    id: "creator-management",
    icon: "🤝",
    title: "Creator Management",
    description: "Brand deals, negotiations, contracts and campaign delivery handled for the creators we manage.",
    featured: true,
  },
];

const FeatureCard = ({ icon, title, description, featured, index }) => {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };
  return (
    <motion.div
      variants={fadeUp}
      onMouseMove={onMove}
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className={`gradient-border group relative overflow-hidden rounded-3xl border border-white/10 p-7 ${
        featured ? "bg-gradient-to-br from-primary/20 via-plum to-accent/20" : "bg-plum"
      }`}
    >
      {/* cursor spotlight */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: "radial-gradient(320px circle at var(--x) var(--y), rgba(255,122,80,0.14), transparent 60%)" }}
      />
      <div className="relative">
        <div className="flex items-start justify-between">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/5 text-3xl ring-1 ring-white/10 transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110">
            {icon}
          </span>
          <span className="font-display text-sm font-semibold text-white/25">0{index + 1}</span>
        </div>
        <h3 className="mt-6 font-display text-xl font-bold">
          {title}
          {featured && (
            <span className="ml-2 rounded-full bg-mint/[0.15] px-2 py-0.5 align-middle font-inter text-[10px] font-semibold uppercase tracking-wider text-mint">
              New
            </span>
          )}
        </h3>
        <p className="mt-2 leading-relaxed text-white/[0.65]">{description}</p>
      </div>
    </motion.div>
  );
};

const Business = () => (
  <section id="services" className="relative py-20 sm:py-28">
    <div className="container-x relative">
      <SectionHeading
        eyebrow="Services"
        title="Everything You Need To"
        highlight="Grow."
        subtitle="Our comprehensive suite of tools and services designed to help creators succeed"
      />
      <motion.div
        className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
      >
        {features.map((f, i) => (
          <FeatureCard key={f.id} {...f} index={i} />
        ))}
      </motion.div>
    </div>
  </section>
);

export default Business;
