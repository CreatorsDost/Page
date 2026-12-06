import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { SectionHeading, Reveal } from "./ui";

const steps = [
  {
    title: "Book a free call",
    text: "Tell us about you, your goals, or your brand. We listen first.",
  },
  {
    title: "Research & strategy",
    text: "Niche, audience and competitor research turns into a clear monthly plan.",
  },
  {
    title: "Create & execute",
    text: "Ideas, scripts, editing and posting — or a matched creator campaign for brands.",
  },
  {
    title: "Grow & monetise",
    text: "We review analytics, double down on what works, and bring in brand deals.",
  },
];

const Process = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <section className="relative py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading eyebrow="How it works" title="From first call to" highlight="first viral reel." />

        <div ref={ref} className="relative mx-auto max-w-3xl">
          {/* track */}
          <div className="absolute bottom-2 left-[1.4rem] top-2 w-[2px] bg-white/10 sm:left-1/2 sm:-translate-x-1/2" />
          <motion.div
            style={{ scaleY }}
            className="absolute bottom-2 left-[1.4rem] top-2 w-[2px] origin-top bg-gradient-to-b from-primary via-secondary to-accent sm:left-1/2 sm:-translate-x-1/2"
          />

          <ol className="space-y-12 sm:space-y-16">
            {steps.map((s, i) => {
              const right = i % 2 === 1;
              return (
                <li key={s.title} className="relative grid grid-cols-[3rem_1fr] items-center gap-4 sm:grid-cols-2 sm:gap-16">
                  <motion.span
                    className="absolute left-0 top-0 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-white/[0.15] bg-ink font-display text-lg font-bold text-secondary sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2"
                    initial={{ scale: 0.4, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  >
                    {i + 1}
                  </motion.span>
                  <div className={`col-start-2 ${right ? "sm:col-start-2" : "sm:col-start-1 sm:text-right"}`}>
                    <Reveal y={30}>
                      <div className="glass rounded-2xl p-6">
                        <h3 className="font-display text-xl font-bold">{s.title}</h3>
                        <p className="mt-2 text-white/[0.65]">{s.text}</p>
                      </div>
                    </Reveal>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default Process;
