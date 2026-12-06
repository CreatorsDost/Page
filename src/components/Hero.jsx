import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";
import HeroVisual from "./HeroVisual";
import { waLink } from "../constants/site";

const ease = [0.22, 1, 0.36, 1];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
};
const item = {
  hidden: { opacity: 0, y: 30, filter: "blur(10px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.9, ease } },
};

const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section id="home" ref={ref} className="relative overflow-hidden pb-16 pt-32 sm:pt-36 lg:min-h-screen">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-10 h-[28rem] w-[28rem] rounded-full bg-primary/25 blur-[120px]" />
        <div className="absolute -right-32 top-1/3 h-[32rem] w-[32rem] rounded-full bg-accent/20 blur-[140px]" />
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage: "radial-gradient(ellipse at 50% 30%, black 20%, transparent 70%)",
            WebkitMaskImage: "radial-gradient(ellipse at 50% 30%, black 20%, transparent 70%)",
          }}
        />
      </div>

      <div className="container-x relative z-10 grid items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
        {/* Copy */}
        <motion.div style={{ y: textY, opacity: fade }} variants={container} initial="hidden" animate="visible">
          <motion.div variants={item} className="flex flex-wrap gap-2">
            <span className="eyebrow">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-mint" />
              </span>
              Creator & Media Management
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-6 font-display text-[2.4rem] font-extrabold leading-[1.04] tracking-tight xs:text-5xl lg:text-[4.1rem]"
          >
            Your Job Pays the Bills.
            <br />
            <span className="text-gradient">Your Personal Brand Builds Your Future.</span>
          </motion.h1>

          <motion.p variants={item} className="mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
            CreatorsDost helps busy professionals become recognized creators through research-driven content,
            strategic storytelling, and end-to-end content execution.
          </motion.p>
          <motion.p variants={item} className="mt-3 max-w-xl text-base leading-relaxed text-white/50">
            We also <span className="font-semibold text-secondary">manage Instagram creators</span> — connecting brands
            with the right voices and handling every collaboration end to end.
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-col gap-3 xs:flex-row">
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-primary group">
              Book a Call
              <FiArrowRight className="transition-transform group-hover:translate-x-1" />
            </a>
            <a href="#creators" className="btn-ghost">
              Explore Creators
            </a>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-10 grid grid-cols-3 gap-3 border-t border-white/10 pt-7 sm:gap-6"
          >
            {[
              { icon: "👥", label: "Growing Creator Community" },
              { icon: "🎯", label: "Personalized Strategy" },
              { icon: "🤝", label: "1-on-1 Creator Support" },
            ].map((t) => (
              <div key={t.label} className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/5 text-xl ring-1 ring-white/10">
                  {t.icon}
                </span>
                <span className="text-xs leading-snug text-white/75 sm:text-sm">{t.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Visual */}
        <motion.div style={{ y: imgY }} className="relative">
          <HeroVisual />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
