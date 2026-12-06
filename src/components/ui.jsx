import { motion, useScroll, useSpring } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { waLink } from "../constants/site";

const ease = [0.22, 1, 0.36, 1];

/** Fades + lifts children into view as you scroll. */
export const Reveal = ({ children, delay = 0, y = 40, className = "", as = "div" }) => {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, ease, delay }}
    >
      {children}
    </Tag>
  );
};

export const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

export const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

/** Section header: eyebrow + headline (words rise in) + subtitle. */
export const SectionHeading = ({ eyebrow, title, highlight, subtitle, align = "center" }) => {
  const words = title.split(" ");
  return (
    <div className={`mb-14 sm:mb-16 ${align === "center" ? "text-center mx-auto" : ""} max-w-3xl`}>
      {eyebrow && (
        <Reveal y={16}>
          <span className="eyebrow">{eyebrow}</span>
        </Reveal>
      )}
      <motion.h2
        className="mt-5 font-display text-[2rem] font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        variants={{ visible: { transition: { staggerChildren: 0.06 } } }}
      >
        {words.map((w, i) => (
          <span key={i} className="inline-block overflow-hidden pb-1 align-bottom">
            <motion.span
              className="inline-block"
              variants={{ hidden: { y: "110%" }, visible: { y: 0, transition: { duration: 0.7, ease } } }}
            >
              {w}&nbsp;
            </motion.span>
          </span>
        ))}
        {highlight && (
          <span className="inline-block overflow-hidden pb-1 align-bottom">
            <motion.span
              className="inline-block text-gradient"
              variants={{ hidden: { y: "110%" }, visible: { y: 0, transition: { duration: 0.7, ease } } }}
            >
              {highlight}
            </motion.span>
          </span>
        )}
      </motion.h2>
      {subtitle && (
        <Reveal delay={0.15} y={20}>
          <p className="mt-5 text-base leading-relaxed text-white/60 sm:text-lg">{subtitle}</p>
        </Reveal>
      )}
    </div>
  );
};

/** Thin gradient bar at the top that tracks page scroll. */
export const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });
  return (
    <motion.div
      className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-gradient-brand"
      style={{ scaleX }}
    />
  );
};

/** Always-visible WhatsApp bubble (bottom-right). */
export const FloatingWhatsApp = () => (
  <motion.a
    href={waLink()}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Chat with us on WhatsApp"
    className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-[#fff] shadow-[0_10px_30px_-5px_rgba(37,211,102,0.6)] sm:bottom-7 sm:right-7"
    initial={{ scale: 0, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    transition={{ delay: 1.2, type: "spring", stiffness: 200, damping: 15 }}
    whileHover={{ scale: 1.1 }}
    whileTap={{ scale: 0.92 }}
  >
    <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-30" />
    <FaWhatsapp className="relative h-7 w-7" />
  </motion.a>
);

/** Image with a branded gradient fallback if the remote photo fails to load. */
export const SmartImage = ({ src, alt, className = "" }) => (
  <img
    src={src}
    alt={alt}
    loading="lazy"
    className={className}
    onError={(e) => {
      e.currentTarget.style.visibility = "hidden";
    }}
  />
);
