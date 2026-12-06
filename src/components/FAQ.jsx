import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronDown } from "react-icons/fi";
import { FiPlus } from "react-icons/fi";

import { SectionHeading } from "./ui";

const faqs = [
  {
    id: 1,
    question: "How do I get started?",
    answer:
      "Getting started is simple! Choose a plan, book a free strategy call, and our team will help you optimize your profile and create your first content calendar.",
  },
  {
    id: 2,
    question: "Do you guarantee followers?",
    answer:
      "We don't guarantee followers, but we guarantee results. Our data-driven strategies focus on engagement, reach, and authentic growth. Most creators see 3-10x growth within 3-6 months.",
  },
  {
    id: 3,
    question: "Do you edit videos?",
    answer:
      "Yes! Depending on your plan, we provide professional editing for short-form insta reels. Starter includes basic support, while Growth and Premium include editing with captions, effects, and optimization.",
  },
  {
    id: 4,
    question: "Can beginners join?",
    answer:
      "Absolutely! We work with creators at every stage - from complete beginners to established influencers. Our Starter plan is perfect for getting started with solid foundations.",
  },
  {
    id: 5,
    question: "How often do we meet?",
    answer:
      "It depends on your plan. Starter includes 1 strategy session, Growth includes 2 monthly calls, and Premium includes weekly calls. You can also book extra calls anytime.",
  },
  {
    id: 6,
    question: "What platforms do you support?",
    answer:
      "Currently, CreatorsDost focuses exclusively on Instagram to provide the best possible growth strategies. We plan to expand to YouTube in the future as we continue to grow.",
  },
  {
    id: 7,
    question: "Do you manage creators and brand collaborations?",
    answer:
      "Yes. CreatorsDost is a media management company — we manage Instagram creators and connect them with brands. Brands can pick a creator and package from our roster, and we handle briefs, approvals, timelines and payments end to end.",
  },
];

const Item = ({ faq, open, onToggle, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.5 }}
    transition={{ duration: 0.6, delay: index * 0.05 }}
    className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
      open ? "border-primary/40 bg-primary/[0.06]" : "border-white/10 bg-plum hover:border-white/20"
    }`}
  >
    <button
      onClick={onToggle}
      aria-expanded={open}

      className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left sm:px-6 sm:py-5"
    >
      <span className="font-display text-base font-semibold sm:text-lg">{faq.question}</span>
      <motion.span
        animate={{ rotate: open ? 180 : 0 }}
      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
    >
      <span className="font-display text-lg font-semibold">{faq.question}</span>
      <motion.span
        animate={{ rotate: open ? 45 : 0 }}
        transition={{ duration: 0.3 }}
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
          open ? "bg-gradient-brand" : "bg-white/5 ring-1 ring-white/10"
        }`}
      >
        <FiChevronDown />
        <FiPlus />
      </motion.span>
    </button>
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="px-4 pb-5 text-sm leading-relaxed text-white/70 sm:px-6 sm:pb-6 sm:text-base">{faq.answer}</p>
          <p className="px-6 pb-6 leading-relaxed text-white/70">{faq.answer}</p>
        </motion.div>
      )}
    </AnimatePresence>
  </motion.div>
);

const FAQ = () => {
  const [openId, setOpenId] = useState(1);
  return (
    <section id="faq" className="relative py-20 sm:py-28">
      <div className="container-x max-w-4xl">
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently Asked"
          highlight="Questions"
          subtitle="Everything you need to know about CreatorsDost"
        />
        <div className="space-y-4">
          {faqs.map((f, i) => (
            <Item
              key={f.id}
              faq={f}
              index={i}
              open={openId === f.id}
              onToggle={() => setOpenId(openId === f.id ? null : f.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
