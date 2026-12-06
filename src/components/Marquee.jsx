const words = [
  "Personal Branding",
  "Creator Management",
  "Brand Collaborations",
  "Viral Scripts",
  "Reel Editing",
  "Content Strategy",
  "Growth Consulting",
  "Instagram First",
];

const Row = ({ reverse = false, className = "" }) => (
  <div className={`flex overflow-hidden ${className}`}>
    <div
      className={`flex w-max shrink-0 animate-marquee items-center gap-8 pr-8 ${reverse ? "[animation-direction:reverse]" : ""}`}
    >
      {[...words, ...words].map((w, i) => (
        <span key={i} className="flex items-center gap-8 whitespace-nowrap font-display text-xl font-semibold sm:text-2xl">
          {w}
          <span className="text-secondary">✦</span>
        </span>
      ))}
    </div>
  </div>
);

const Marquee = () => (
  <div className="relative py-10 sm:py-14" aria-hidden="true">
    <div className="-mx-4 -rotate-2 bg-gradient-brand py-4 text-ink shadow-glow-lg">
      <Row />
    </div>
    <div className="-mx-4 -mt-2 rotate-1 border-y border-white/10 bg-plum py-4 text-white/60">
      <Row reverse />
    </div>
  </div>
);

export default Marquee;
