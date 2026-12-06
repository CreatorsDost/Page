import { motion } from "framer-motion";
import { AiFillInstagram } from "react-icons/ai";
import { FaWhatsapp } from "react-icons/fa";
import { FiMail, FiArrowUp } from "react-icons/fi";
import { logo } from "../assets";
import { EMAIL, INSTAGRAM_URL, WHATSAPP_DISPLAY, waLink, mailLink } from "../constants/site";

const columns = [
  {
    title: "Company",
    links: [
      { name: "About", href: "#about" },
      { name: "Services", href: "#services" },
      { name: "Pricing", href: "#pricing" },
    ],
  },
  {
    title: "Creators",
    links: [
      { name: "Our Roster", href: "#creators" },
      { name: "Results", href: "#featured-reels" },
      { name: "Testimonials", href: "#testimonials" },
    ],
  },
  {
    title: "Help",
    links: [
      { name: "FAQ", href: "#faq" },
      { name: "Contact", href: "#contact" },
    ],
  },
];

const socials = [
  { name: "Instagram", icon: AiFillInstagram, href: INSTAGRAM_URL, external: true },
  { name: "WhatsApp", icon: FaWhatsapp, href: waLink(), external: true },
  { name: "Email", icon: FiMail, href: mailLink() },
];

const Footer = () => (
  <footer className="relative overflow-hidden border-t border-white/10 pt-16">
    <div className="container-x">
      <div className="grid gap-12 pb-12 md:grid-cols-[1.3fr_2fr]">
        <div>
          <div className="flex items-center gap-3">
            <img src={logo} alt="" className="h-9 w-auto drop-shadow-[0_4px_14px_rgba(255,122,80,0.45)]" />
            <span className="font-display text-xl font-bold">CreatorsDost</span>
          </div>
          <p className="mt-4 max-w-sm leading-relaxed text-white/[0.55]">
            Helping creators grow smarter, not harder. Personalized content strategy, professional editing, growth
            consulting and creator management for ambitious creators and brands.
          </p>
          <div className="mt-6 space-y-1 text-sm text-white/60">
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="block hover:text-white">
              {WHATSAPP_DISPLAY}
            </a>
            <a href={mailLink()} className="block hover:text-white">
              {EMAIL}
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 xs:grid-cols-3">
          {columns.map((c) => (
            <div key={c.title}>
              <h4 className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-white/40">{c.title}</h4>
              <ul className="space-y-3">
                {c.links.map((l) => (
                  <li key={l.name}>
                    <a href={l.href} className="text-white/[0.65] transition-colors hover:text-secondary">
                      {l.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col items-center justify-between gap-6 border-t border-white/10 py-8 sm:flex-row">
        <p className="text-sm text-white/40">© 2026 CreatorsDost. All Rights Reserved.</p>
        <div className="flex gap-3">
          {socials.map((s) => (
            <motion.a
              key={s.name}
              href={s.href}
              target={s.external ? "_blank" : undefined}
              rel="noopener noreferrer"
              title={s.name}
              aria-label={s.name}
              whileHover={{ y: -4 }}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.15] bg-white/5 transition-colors hover:border-primary/60 hover:bg-primary/[0.15]"
            >
              <s.icon className="h-5 w-5" />
            </motion.a>
          ))}
          <a
            href="#home"
            aria-label="Back to top"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-brand"
          >
            <FiArrowUp className="h-5 w-5" />
          </a>
        </div>
      </div>
    </div>

    {/* Oversized wordmark */}
    <motion.p
      aria-hidden="true"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none select-none whitespace-nowrap text-center font-display text-[17vw] font-extrabold leading-[0.8] tracking-tighter text-white/[0.04]"
    >
      CreatorsDost
    </motion.p>
  </footer>
);

export default Footer;
