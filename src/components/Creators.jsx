import { useEffect, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { AiFillInstagram, AiFillYoutube } from "react-icons/ai";
import { FiMapPin, FiPlus, FiX, FiChevronRight, FiChevronDown } from "react-icons/fi";
import { SectionHeading, Reveal } from "./ui";
import { creators } from "../constants/creators";
import { waLink } from "../constants/site";

// How many creators show before the "Show all" button appears.
const INITIAL_VISIBLE = 7;

const tabs = [
  { id: "instagram", label: "Instagram", icon: AiFillInstagram, live: true },
  { id: "youtube", label: "YouTube", icon: AiFillYoutube, live: false },
];

const initials = (name) =>
  name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

/** Creator photo, or initials / plus icon if there's no photo (or it fails to load). */
const CreatorAvatar = ({ c }) => {
  const [failed, setFailed] = useState(false);

  if (c.image && !failed) {
    return (
      <img
        src={c.image}
        alt={c.name}
        loading="lazy"
        onError={() => setFailed(true)}
        className="h-full w-full rounded-full bg-plum object-cover"
      />
    );
  }
  return (
    <div className="flex h-full w-full items-center justify-center rounded-full bg-plum font-display text-2xl font-bold text-white/70">
      {c.isTemplate ? <FiPlus className="h-8 w-8 text-white/40" /> : initials(c.name)}
    </div>
  );
};

const Stat = ({ label, value }) => (
  <div className="rounded-xl bg-white/[0.04] px-2 py-3 text-center ring-1 ring-white/5">
    <div className="whitespace-nowrap font-display text-base font-bold">{value}</div>
    <div className="mt-0.5 text-[10px] uppercase tracking-wider text-white/[0.45]">{label}</div>
  </div>
);

const IgBadge = ({ size = "h-7 w-7" }) => (
  <span className={`absolute -bottom-1 -right-1 flex ${size} items-center justify-center rounded-full bg-ink ring-2 ring-plum`}>
    <AiFillInstagram className="h-3.5 w-3.5 text-secondary" />
  </span>
);

const TemplateBadge = () => (
  <span className="absolute right-3 top-3 z-10 rounded-full border border-dashed border-white/25 bg-ink/60 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-white/50 backdrop-blur">
    Template
  </span>
);

const spring = { type: "spring", stiffness: 320, damping: 32 };

/** Compact card shown in the grid. Click to expand into CreatorDetail. */
const CreatorCard = ({ c, index, onOpen }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.6, delay: (index % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
  >
    <motion.button
      type="button"
      layoutId={`creator-${c.id}`}
      transition={spring}
      onClick={() => onOpen(c.id)}
      whileHover={{ y: -6 }}
      aria-label={`View ${c.name}'s details and packages`}
      className="gradient-border group relative flex h-full w-full flex-col items-center overflow-hidden rounded-[1.5rem] border border-white/10 bg-plum p-4 pt-6 text-center shadow-card sm:p-6"
    >
      {c.isTemplate && <TemplateBadge />}
      <span className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-br from-primary/40 via-accent/25 to-transparent opacity-70" />

      <motion.span
        layoutId={`creator-avatar-${c.id}`}
        transition={spring}
        className="relative block h-16 w-16 rounded-full bg-gradient-brand p-[2px] shadow-glow sm:h-20 sm:w-20"
      >
        <CreatorAvatar c={c} />
        <IgBadge />
      </motion.span>

      <span className="relative mt-3 block w-full truncate font-display text-base font-bold sm:text-lg">{c.name}</span>
      <span className="relative block w-full truncate text-xs text-secondary sm:text-sm">{c.handle}</span>
      <span className="relative mt-2 max-w-full truncate rounded-full bg-white/5 px-2.5 py-0.5 text-[11px] text-white/60 ring-1 ring-white/10">
        {c.niche}
      </span>

      <span className="relative mt-4 flex w-full items-center justify-center gap-3 border-t border-white/10 pt-3 sm:gap-5">
        <span>
          <b className="block font-display text-sm sm:text-base">{c.stats.followers || "—"}</b>
          <span className="whitespace-nowrap text-[10px] uppercase tracking-wider text-white/[0.45]">Followers</span>
        </span>
        <span className="h-6 w-px bg-white/10" />
        <span>
          <b className="block whitespace-nowrap font-display text-sm sm:text-base">{c.stats.avgViews || "—"}</b>
          <span className="whitespace-nowrap text-[10px] uppercase tracking-wider text-white/[0.45]">Avg. Views</span>
        </span>
      </span>

      <span className="relative mt-auto inline-flex items-center gap-1 pt-4 text-xs font-semibold text-secondary transition-transform group-hover:translate-x-0.5 sm:text-sm">
        View packages <FiChevronRight />
      </span>
    </motion.button>
  </motion.div>
);

/** Full details — the card expands into this panel. */
const CreatorDetail = ({ c, onClose }) => {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-6">
      <motion.div
        className="absolute inset-0 bg-ink/80 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <motion.article
        layoutId={`creator-${c.id}`}
        transition={spring}
        role="dialog"
        aria-modal="true"
        aria-label={`${c.name} — details and packages`}
        className="relative flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-t-[2rem] border border-white/10 bg-plum shadow-glow-lg sm:rounded-[2rem]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-ink/60 backdrop-blur transition-colors hover:bg-ink"
        >
          <FiX />
        </button>

        <div className="overflow-y-auto">
          <div className="relative h-24 bg-gradient-to-br from-primary/60 via-accent/40 to-plum-2">
            <div className="absolute inset-0 opacity-40 [background:radial-gradient(circle_at_20%_120%,#FFB578,transparent_55%)]" />
          </div>
          <div className="px-6 pb-6 sm:px-8 sm:pb-8">
          <motion.div
            layoutId={`creator-avatar-${c.id}`}
            transition={spring}
            className="relative -mt-12 h-24 w-24 rounded-full bg-gradient-brand p-[3px] shadow-glow"
          >
            <CreatorAvatar c={c} />
            <IgBadge size="h-8 w-8" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0, transition: { delay: 0.15 } }}
            exit={{ opacity: 0, transition: { duration: 0.1 } }}
          >
            <h3 className="mt-4 font-display text-2xl font-bold">{c.name}</h3>
            <p className="text-sm text-secondary">{c.handle}</p>
            <div className="mt-3 flex flex-wrap gap-2 text-xs text-white/60">
              <span className="rounded-full bg-white/5 px-3 py-1 ring-1 ring-white/10">{c.niche}</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/5 px-3 py-1 ring-1 ring-white/10">
                <FiMapPin className="h-3 w-3" /> {c.location}
              </span>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-2">
              <Stat label="Followers" value={c.stats.followers || "—"} />
              <Stat label="Avg. Views" value={c.stats.avgViews || "—"} />
              <Stat label="Followers" value={c.stats.followers} />
              <Stat label="Avg. Views" value={c.stats.avgViews} />
              <Stat label="Engagement" value={c.stats.engagement || "—"} />
            </div>

            <p className="mb-3 mt-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/[0.45]">
              Packages · tap one to enquire
            </p>
            <ul className="divide-y divide-white/5 overflow-hidden rounded-2xl bg-white/[0.03] ring-1 ring-white/5">
              {c.packages.map((p) => (
                <li key={p.name}>
                  <a
                    href={waLink(`Hello CreatorsDost, I'm interested in the "${p.name}" package with ${c.name} (${c.handle}).`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 px-4 py-3 transition-colors hover:bg-white/[0.04]"
                  >
                    <span>
                      <span className="block text-sm font-medium">{p.name}</span>
                      <span className="block text-xs text-white/[0.45]">{p.detail}</span>
                    </span>
                    <span className="shrink-0 font-display font-bold text-secondary">{p.price}</span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex gap-2">
              <a
                href={waLink(`Hello CreatorsDost, I'm interested in collaborating with ${c.name} (${c.handle}).`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary flex-1 !px-4 !py-3 text-sm"
              >
                Book {c.isTemplate ? "Creator" : c.name.split(" ")[0]}
              </a>
              {c.instagramUrl && (
                <a href={c.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost !px-4 !py-3 text-sm">
                  <AiFillInstagram /> Profile
                </a>
              )}
            </div>
          </motion.div>
          </div>
        </div>
      </motion.article>
    </div>
  );
};

const JoinCard = () => (
  <motion.a
    href={waLink("Hello CreatorsDost, I'm a creator and I'd like to join your roster.")}
    target="_blank"
    rel="noopener noreferrer"
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.7, delay: 0.3 }}
    className="group flex h-full min-h-[16rem] flex-col items-center justify-center rounded-[1.5rem] border-2 border-dashed border-white/[0.15] p-4 text-center sm:p-6 transition-colors hover:border-primary/60 hover:bg-primary/5"
  >
    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-brand shadow-glow transition-transform duration-500 group-hover:rotate-90">
      <FiPlus className="h-6 w-6" />
    </span>
    <h3 className="mt-4 font-display text-lg font-bold sm:text-xl">Are you a creator?</h3>
    <p className="mt-2 max-w-xs text-xs text-white/60 sm:text-sm">
      Join the CreatorsDost roster and let us bring brand collaborations to you.
    </p>
    <span className="mt-3 text-xs font-semibold text-secondary sm:text-sm">Apply on WhatsApp →</span>
  </motion.a>
);

const ComingSoon = () => (
  <motion.div
    initial={{ opacity: 0, scale: 0.96 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0.96 }}
    className="relative mx-auto max-w-2xl overflow-hidden rounded-[2rem] border border-white/10 bg-plum p-10 text-center sm:p-14"
  >
    <div className="absolute -top-20 left-1/2 h-60 w-60 -translate-x-1/2 rounded-full bg-[#FF0033]/20 blur-[90px]" />
    <AiFillYoutube className="relative mx-auto h-16 w-16 text-[#FF3355]" />
    <h3 className="relative mt-5 font-display text-3xl font-bold">YouTube roster coming soon</h3>
    <p className="relative mx-auto mt-3 max-w-md text-white/60">
      We're starting with Instagram. YouTube creator management is next — get on the early list today.
    </p>
    <a
      href={waLink("Hello CreatorsDost, please add me to the YouTube creator early list.")}
      target="_blank"
      rel="noopener noreferrer"
      className="btn-primary relative mt-8"
    >
      Join the early list
    </a>
  </motion.div>
);

const Creators = () => {
  const [tab, setTab] = useState("instagram");
  const [openId, setOpenId] = useState(null);
  const [showAll, setShowAll] = useState(false);
  const list = creators.filter((c) => c.platform === tab);
  const visible = showAll ? list : list.slice(0, INITIAL_VISIBLE);
  const open = creators.find((c) => c.id === openId);

  return (
    <section id="creators" className="relative py-20 sm:py-28">
      <div className="pointer-events-none absolute right-0 top-20 h-96 w-96 rounded-full bg-primary/10 blur-[120px]" />
      <div className="container-x relative">
        <SectionHeading
          eyebrow="Our Creators"
          title="Meet the creators"
          highlight="we manage."
          subtitle="Handpicked Instagram creators with transparent packages. Pick a creator, choose a package, and we'll handle the rest."
        />

        <Reveal y={20} className="mb-12 flex justify-center">
          <div className="glass inline-flex rounded-full p-1.5">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`relative flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors sm:px-6 ${
                  tab === t.id ? "text-white" : "text-white/[0.55] hover:text-white"
                }`}
              >
                {tab === t.id && (
                  <motion.span
                    layoutId="creator-tab"
                    className="absolute inset-0 rounded-full bg-gradient-brand shadow-glow"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <t.icon className="relative h-4 w-4" />
                <span className="relative">{t.label}</span>
                {!t.live && (
                  <span className="relative rounded-full bg-white/[0.15] px-2 py-0.5 text-[10px] uppercase tracking-wider">
                    Soon
                  </span>
                )}
              </button>
            ))}
          </div>
        </Reveal>

        <AnimatePresence mode="wait">
          {tab === "instagram" ? (
            <motion.div key="ig" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <LayoutGroup>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
                  {visible.map((c, i) => (
                    <CreatorCard key={c.id} c={c} index={i} onOpen={setOpenId} />
                  ))}
                  <JoinCard />
                </div>

                {list.length > INITIAL_VISIBLE && (
                  <div className="mt-8 flex justify-center">
                    <button type="button" onClick={() => setShowAll((v) => !v)} className="btn-ghost text-sm">
                      {showAll ? "Show fewer" : `Show all ${list.length} creators`}
                      <FiChevronDown className={`transition-transform ${showAll ? "rotate-180" : ""}`} />
                    </button>
                  </div>
                )}

                <AnimatePresence>
                  {open && <CreatorDetail key={open.id} c={open} onClose={() => setOpenId(null)} />}
                </AnimatePresence>
              </LayoutGroup>
            </motion.div>
          ) : (
            <ComingSoon key="yt" />
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Creators;
