import { useEffect, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { AiFillHeart, AiOutlineHeart } from "react-icons/ai";
import { FiBookmark, FiMessageCircle, FiSend, FiPlay, FiTrendingUp } from "react-icons/fi";
import { creators } from "../constants/creators";
// The phone cycles through the roster — one photo per creator.
const REELS = creators
  .filter((c) => c.heroImage && !c.isTemplate)
  .map((c) => ({ src: c.heroImage, creator: c, caption: `${c.name} · ${c.niche}` }));
import { logo } from "../assets";
import { creators } from "../constants/creators";
import reel1 from "../assets/reel_1.png";
import reel7 from "../assets/reel_7.png";
import reel3 from "../assets/reel3.png";
import reel5 from "../assets/reel5.png";
import reel6 from "../assets/reel6.png";

// Reels that play on the phone — same stats as the "Featured Reels" section.
const REELS = [
  { src: reel1, views: "3.6M", likes: "228K", caption: "How I Got 3.6M Views in 48 Hours" },
  { src: reel7, views: "1.1M", likes: "52K", caption: "5 Editing Tricks for Instant Growth" },
  { src: reel5, views: "777K", likes: "9.8K", caption: "The Hook That Kept Everyone Watching" },
  { src: reel6, views: "686K", likes: "43.1K", caption: "The Caption That Triggered Shares" },
  { src: reel3, views: "618K", likes: "8.9K", caption: "From Zero to 618K Reach Overnight" },
];
const REEL_MS = 3400;

const TOASTS = [
  { icon: "🤝", title: "New collab request", sub: "Campaign brief received" },
  { icon: "🚀", title: "Reel crossed 1M views", sub: "Boosting what works" },
  { icon: "📅", title: "Content calendar ready", sub: "30 ideas · 8 scripts" },
];

const ease = [0.22, 1, 0.36, 1];

/** Wraps a floating card: pops in, bobs gently, and shifts with the mouse at its own depth. */
const Float = ({ className = "", depth = 20, mx, my, delay = 0, bob = 8, children }) => {
  const x = useTransform(mx, (v) => v * depth);
  const y = useTransform(my, (v) => v * depth);
  return (
    <motion.div className={`absolute z-30 ${className}`} style={{ x, y }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.7, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: [0, -bob, 0] }}
        transition={{
          opacity: { delay: 0.9 + delay, duration: 0.5 },
          scale: { delay: 0.9 + delay, type: "spring", stiffness: 180, damping: 14 },
          y: { delay: 0.9 + delay, duration: 4.5 + delay, repeat: Infinity, ease: "easeInOut" },
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
};

const glassCard =
  "rounded-2xl border border-white/15 bg-[#1a1220]/70 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.8)] backdrop-blur-xl";

/** "3.6M" that counts up from 0. */
const CountUp = ({ to = 3.6, suffix = "M" }) => {
  const mv = useMotionValue(0);
  const text = useTransform(mv, (v) => `${v.toFixed(1)}${suffix}`);
  useEffect(() => {
    const c = animate(mv, to, { duration: 2.2, delay: 1.2, ease: "easeOut" });
    return c.stop;
  }, [mv, to]);
  return <motion.span>{text}</motion.span>;
};

const Phone = () => {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % REELS.length), REEL_MS);
    return () => clearInterval(t);
  }, []);
  const reel = REELS[i];

  return (
    <div className="relative rounded-[2.6rem] bg-gradient-to-b from-[#3a2a36] via-[#1b131f] to-[#0e0a12] p-[9px] shadow-[0_40px_100px_-20px_rgba(255,122,80,0.45),0_0_0_1px_rgba(255,255,255,0.12)] sm:rounded-[3rem] sm:p-[11px]">
      {/* side buttons */}
      <span className="absolute -left-[3px] top-24 h-10 w-[3px] rounded-l bg-[#3a2a36]" />
      <span className="absolute -left-[3px] top-36 h-14 w-[3px] rounded-l bg-[#3a2a36]" />
      <span className="absolute -right-[3px] top-28 h-16 w-[3px] rounded-r bg-[#3a2a36]" />

      <div className="relative aspect-[9/19.5] w-full overflow-hidden rounded-[2.1rem] bg-black sm:rounded-[2.45rem]">
        {/* reel */}
        <AnimatePresence initial={false}>
          {/* Reel screenshots are wider than the phone screen, so show the whole
              image (no crop/zoom) over a blurred copy that fills the edges. */}
          <motion.div
            key={reel.src}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          >
            <img src={reel.src} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-xl" />
            <img src={reel.src} alt="" className="absolute inset-0 h-full w-full object-contain" />
          </motion.div>
          <motion.img
            key={reel.src}
            src={reel.src}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
            initial={{ opacity: 0, scale: 1.15 }}
            animate={{ opacity: 1, scale: 1.02 }}
            exit={{ opacity: 0 }}
            transition={{ opacity: { duration: 0.6 }, scale: { duration: REEL_MS / 1000 + 0.6, ease: "linear" } }}
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/80" />

        {/* dynamic island */}
        <div className="absolute left-1/2 top-2.5 h-5 w-20 -translate-x-1/2 rounded-full bg-black sm:h-6 sm:w-24" />

        {/* story-style progress */}
        <div className="absolute inset-x-3 top-10 flex gap-1 sm:top-11">
          {REELS.map((r, n) => (
            <span key={r.src} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/25">
              {n < i && <span className="block h-full w-full bg-white" />}
              {n === i && (
                <motion.span
                  key={`p-${i}`}
                  className="block h-full origin-left bg-white"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: REEL_MS / 1000, ease: "linear" }}
                />
              )}
            </span>
          ))}
        </div>
        <div className="absolute left-3 top-[3.4rem] text-[11px] font-semibold text-white/90 sm:top-[3.6rem] sm:text-xs">Reels</div>

        {/* right rail */}
        <div className="absolute bottom-24 right-2.5 flex flex-col items-center gap-3.5 text-white sm:bottom-28 sm:gap-4">
          <div className="relative flex flex-col items-center">
            <AiFillHeart className="h-6 w-6 text-[#ff3b5c] drop-shadow sm:h-7 sm:w-7" />
            <AnimatePresence mode="wait">
              {reel.likes && <motion.span
              <motion.span
                key={reel.likes}
                className="mt-0.5 text-[10px] font-semibold"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
              >
                {reel.likes}
              </motion.span>}
              </motion.span>
            </AnimatePresence>
            {/* floating hearts */}
            {[0, 1, 2, 3].map((n) => (
              <motion.span
                key={n}
                className="pointer-events-none absolute -top-2 text-[#ff3b5c]"
                initial={{ opacity: 0, y: 0, x: 0, scale: 0.6 }}
                animate={{ opacity: [0, 1, 0], y: -90, x: [0, n % 2 ? 10 : -10, n % 2 ? -6 : 6], scale: [0.6, 1.1, 0.8] }}
                transition={{ duration: 2.4, delay: 1.5 + n * 0.6, repeat: Infinity, repeatDelay: 1.2, ease: "easeOut" }}
              >
                <AiFillHeart className="h-4 w-4" />
              </motion.span>
            ))}
          </div>
          <FiMessageCircle className="h-5 w-5 sm:h-6 sm:w-6" />
          <FiSend className="h-5 w-5 sm:h-6 sm:w-6" />
          <FiBookmark className="h-5 w-5 sm:h-6 sm:w-6" />
        </div>

        {/* caption */}
        <div className="absolute inset-x-3 bottom-4 text-white sm:bottom-5">
          <div className="flex items-center gap-2">
            <img src={reel.creator.image} alt="" className="h-7 w-7 rounded-full object-cover ring-2 ring-primary/70" />
            <span className="text-[11px] font-semibold sm:text-xs">{reel.creator.handle.replace("@", "")}</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#120c16] ring-2 ring-primary/70">
              <img src={logo} alt="" className="h-3.5 w-auto" />
            </span>
            <span className="text-[11px] font-semibold sm:text-xs">creatorsdost</span>
            <span className="rounded-md border border-white/60 px-1.5 py-0.5 text-[9px] font-semibold sm:text-[10px]">Follow</span>
          </div>
          <AnimatePresence mode="wait">
            <motion.p
              key={reel.caption}
              className="mt-2 line-clamp-2 pr-10 text-[11px] leading-snug text-white/90 sm:text-xs"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.35 }}
            >
              {reel.caption}
            </motion.p>
          </AnimatePresence>
          <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-semibold backdrop-blur">
            <FiPlay className="h-2.5 w-2.5 fill-white" /> {reel.creator.stats.followers} followers
            <FiPlay className="h-2.5 w-2.5 fill-white" /> {reel.views} views
          </span>
        </div>

        {/* glass glare */}
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.18)_0%,rgba(255,255,255,0.04)_28%,transparent_45%)]" />
      </div>
    </div>
  );
};

const ToastCard = () => {
  const [n, setN] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setN((v) => (v + 1) % TOASTS.length), 3800);
    return () => clearInterval(t);
  }, []);
  const toast = TOASTS[n];
  return (
    <div className={`${glassCard} w-[14.5rem] overflow-hidden p-3 sm:w-[17rem]`}>
      <AnimatePresence mode="wait">
        <motion.div
          key={toast.title}
          className="flex items-center gap-3"
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ duration: 0.4, ease }}
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-brand text-lg">
            {toast.icon}
          </span>
          <span className="min-w-0">
            <span className="block text-xs font-semibold leading-tight sm:text-sm">{toast.title}</span>
            <span className="mt-0.5 block text-[11px] leading-tight text-white/55">{toast.sub}</span>
          </span>
          <span className="ml-auto self-start text-[10px] text-white/40">now</span>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

const BARS = [28, 40, 34, 55, 48, 72, 100];

const ViewsCard = () => (
  <div className={`${glassCard} w-40 p-3.5 sm:w-48 sm:p-4`}>
    <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-white/50">
      Top reel
      <span className="inline-flex items-center gap-0.5 rounded-full bg-mint/15 px-1.5 py-0.5 font-semibold normal-case tracking-normal text-mint">
        <FiTrendingUp className="h-3 w-3" /> viral
      </span>
    </div>
    <div className="mt-1 font-display text-2xl font-extrabold sm:text-3xl">
      <CountUp />
      <span className="ml-1 text-xs font-medium text-white/50">views</span>
    </div>
    <div className="mt-3 flex h-12 items-end gap-1.5">
      {BARS.map((h, n) => (
        <motion.span
          key={n}
          className={`flex-1 rounded-t-md ${n === BARS.length - 1 ? "bg-gradient-to-t from-primary to-secondary" : "bg-white/15"}`}
          initial={{ height: "8%" }}
          animate={{ height: `${h}%` }}
          transition={{ delay: 1.3 + n * 0.08, duration: 0.8, ease }}
        />
      ))}
    </div>
  </div>
);

const CreatorsCard = () => {
  const people = creators.filter((c) => c.image && !c.isTemplate).slice(0, 4);
  return (
    <div className={`${glassCard} p-3 sm:p-3.5`}>
      <div className="flex -space-x-2.5">
        {people.map((c, n) => (
          <motion.img
            key={c.id}
            src={c.image}
            alt={c.name}
            className="h-9 w-9 rounded-full object-cover ring-2 ring-[#1a1220] sm:h-10 sm:w-10"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.4 + n * 0.12 }}
          />
        ))}
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-brand text-xs font-bold ring-2 ring-[#1a1220] sm:h-10 sm:w-10">
          +
        </span>
      </div>
      <p className="mt-2 text-xs font-semibold sm:text-sm">Creators we manage</p>
      <p className="text-[11px] text-white/50">Instagram · growing roster</p>
    </div>
  );
};

const HeroVisual = () => {
  // Mouse-driven 3D tilt (desktop). On touch devices it just floats.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 90, damping: 18, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 90, damping: 18, mass: 0.6 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-14, 14]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [10, -10]);
  const glowX = useTransform(sx, [-0.5, 0.5], ["30%", "70%"]);
  const glowY = useTransform(sy, [-0.5, 0.5], ["35%", "65%"]);
  const glow = useTransform([glowX, glowY], ([x, y]) => `radial-gradient(circle at ${x} ${y}, rgba(255,122,80,0.35), transparent 55%)`);

  const onMove = (e) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="relative mx-auto aspect-[1/1.3] w-full max-w-[560px] [perspective:1400px] sm:aspect-[1/1.02]"
    >
      {/* backdrop: glow that follows the mouse, rotating rings, orbit dots */}
      <motion.div className="absolute inset-0 rounded-full" style={{ background: glow }} />
      <div className="absolute left-1/2 top-1/2 h-[88%] w-[88%] -translate-x-1/2 -translate-y-1/2 animate-spin-slow rounded-full border border-dashed border-white/10" />
      <div
        className="absolute left-1/2 top-1/2 h-[66%] w-[66%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 [animation:spin-slow_26s_linear_infinite_reverse]"
        style={{ background: "conic-gradient(from 0deg, transparent 0deg, rgba(255,122,80,0.5) 60deg, transparent 120deg, transparent 220deg, rgba(232,69,111,0.45) 280deg, transparent 340deg)", WebkitMask: "radial-gradient(circle, transparent 64%, #000 65%, #000 66%, transparent 67%)", mask: "radial-gradient(circle, transparent 64%, #000 65%, #000 66%, transparent 67%)" }}
      />
      {[
        "left-[8%] top-[22%] h-2 w-2 bg-secondary",
        "right-[10%] top-[12%] h-1.5 w-1.5 bg-accent",
        "right-[4%] bottom-[30%] h-2.5 w-2.5 bg-primary",
        "left-[14%] bottom-[12%] h-1.5 w-1.5 bg-white/70",
      ].map((cls, n) => (
        <motion.span
          key={cls}
          className={`absolute rounded-full ${cls} shadow-[0_0_12px_currentColor]`}
          animate={{ opacity: [0.3, 1, 0.3], scale: [1, 1.5, 1] }}
          transition={{ duration: 3 + n, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      {/* phone */}
      <motion.div
        className="absolute left-1/2 top-1/2 z-20 w-[52%] min-w-[190px] max-w-[270px] sm:w-[48%]"
        style={{ x: "-50%", y: "-50%", rotateX, rotateY, transformStyle: "preserve-3d" }}
        initial={{ opacity: 0, y: "-40%", rotateZ: -6 }}
        animate={{ opacity: 1, y: "-50%", rotateZ: 0 }}
        transition={{ duration: 1.2, ease, delay: 0.3 }}
      >
        <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
          <Phone />
        </motion.div>
        {/* floor shadow */}
        <div className="mx-auto mt-6 h-6 w-[80%] rounded-[50%] bg-black/70 blur-xl" />
      </motion.div>

      {/* floating cards */}
      <Float mx={sx} my={sy} depth={-36} delay={0} className="-left-2 top-[3%] origin-top-left scale-[0.78] sm:left-[2%] sm:top-[8%] sm:scale-100">
        <ViewsCard />
      </Float>
      <Float mx={sx} my={sy} depth={40} delay={0.25} bob={10} className="-right-2 top-[40%] origin-right scale-[0.78] sm:right-[1%] sm:top-[30%] sm:scale-100">
        <CreatorsCard />
      </Float>
      <Float mx={sx} my={sy} depth={-24} delay={0.5} bob={6} className="-left-2 bottom-[5%] origin-bottom-left scale-[0.82] sm:bottom-[8%] sm:left-[4%] sm:scale-100">
        <ToastCard />
      </Float>
      <Float mx={sx} my={sy} depth={30} delay={0.7} bob={12} className="right-[10%] top-[4%] hidden xs:block">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-primary shadow-glow-lg">
          <AiOutlineHeart className="h-6 w-6" />
        </div>
      </Float>
    </div>
  );
};

export default HeroVisual;
