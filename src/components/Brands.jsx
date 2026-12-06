import { motion } from "framer-motion";
import { SectionHeading } from "./ui";

// ─────────────────────────────────────────────────────────────
//  BRANDS WE'VE WORKED WITH
//  Every image in src/assets/brands/ shows up here automatically.
//  To add a brand: drop its logo (png / jpg / svg / webp) into
//  that folder. The file name becomes the brand name, e.g.
//  "boat.png" -> "Boat". Use NAME_OVERRIDES for special spelling.
// ─────────────────────────────────────────────────────────────

const NAME_OVERRIDES = {
  hp: "HP",
  apple: "Apple",
  swiggy: "Swiggy",
  niat: "NIAT — NxtWave Institute of Advanced Technologies",
  nxtwave: "NxtWave",
  disha: "Disha Publication",
  alta: "ALTA School of Technology",
};

const files = import.meta.glob("../assets/brands/*.{png,jpg,jpeg,svg,webp}", {
  eager: true,
  import: "default",
});

const brands = Object.entries(files)
  .map(([path, src]) => {
    const key = path.split("/").pop().replace(/\.[^.]+$/, "").toLowerCase();
    const name = NAME_OVERRIDES[key] || key.replace(/[-_]+/g, " ").replace(/\b\w/g, (m) => m.toUpperCase());
    return { key, name, src };
  })
  .sort((a, b) => a.key.localeCompare(b.key));

// Repeat the list so one strip is always wider than the screen, then double it for a seamless loop.
const MIN_PER_STRIP = 12;
const strip = brands.length
  ? Array.from({ length: Math.ceil(MIN_PER_STRIP / brands.length) }, () => brands).flat()
  : [];
const loop = [...strip, ...strip];

const Logo = ({ brand }) => (
  <div
    title={brand.name}
    className="group flex h-20 w-40 shrink-0 items-center justify-center rounded-2xl bg-white px-5 shadow-[0_12px_28px_-14px_rgba(255,122,80,0.35)] ring-1 ring-white/10 transition-transform duration-300 hover:-translate-y-1 sm:h-24 sm:w-48 sm:px-6"
  >
    <img
      src={brand.src}
      alt={brand.name}
      loading="lazy"
      draggable="false"
      className="max-h-10 max-w-full select-none object-contain transition-transform duration-300 group-hover:scale-105 sm:max-h-12"
    />
  </div>
);

const Brands = () => {
  if (!brands.length) return null;
  return (
    <section id="brands" className="relative overflow-hidden py-16 sm:py-24">
      <div className="container-x relative">
        <SectionHeading
          eyebrow="Trusted by"
          title="Brands we've"
          highlight="worked with."
          subtitle="Campaigns and collaborations our creators have delivered."
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="marquee-pause relative" aria-label="Brands we've worked with">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-ink to-transparent sm:w-40" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-ink to-transparent sm:w-40" />
          <div className="-my-6 flex overflow-hidden py-9">
            <ul
              className="flex w-max animate-marquee items-center gap-4 pr-4 sm:gap-6 sm:pr-6"
              style={{ animationDuration: `${strip.length * 3.5}s` }}
            >
              {loop.map((b, i) => (
                <li key={`${b.key}-${i}`} aria-hidden={i >= brands.length ? "true" : undefined}>
                  <Logo brand={b} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Brands;
