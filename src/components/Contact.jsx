import { useState } from "react";
import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { FiMail, FiArrowUpRight, FiSend } from "react-icons/fi";
import { Reveal } from "./ui";
import { EMAIL, WHATSAPP_DISPLAY, waLink, mailLink } from "../constants/site";

const roles = ["Brand", "Creator", "Professional"];

const Contact = () => {
  const [form, setForm] = useState({ name: "", role: "Brand", message: "" });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const compose = () =>
    `Hello CreatorsDost!\n\nName: ${form.name || "-"}\nI am a: ${form.role}\n\n${form.message || "I would like to book a call."}`;

  const sendWhatsApp = (e) => {
    e.preventDefault();
    window.open(waLink(compose()), "_blank", "noopener");
  };
  const sendEmail = () => {
    window.location.href = mailLink(`Website enquiry — ${form.role}${form.name ? ` (${form.name})` : ""}`, compose());
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-plum p-6 sm:p-10 lg:p-14">
          {/* glow */}
          <div className="pointer-events-none absolute -left-20 -top-20 h-80 w-80 rounded-full bg-primary/30 blur-[110px]" />
          <div className="pointer-events-none absolute -bottom-24 -right-10 h-96 w-96 rounded-full bg-accent/25 blur-[120px]" />

          <div className="relative grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
            {/* Left: pitch + direct channels */}
            <div>
              <Reveal y={16}>
                <span className="eyebrow">Let's talk</span>
              </Reveal>
              <Reveal delay={0.1}>
                <h2 className="mt-5 font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
                  Ready To Build Your <span className="text-gradient">Personal Brand?</span>
                </h2>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="mt-5 max-w-lg text-lg text-white/[0.65]">
                  Let's create content people actually remember. Whether you're a professional, a creator or a brand
                  looking for creators — we reply fastest on WhatsApp.
                </p>
              </Reveal>

              <div className="mt-9 grid gap-4">
                <Reveal delay={0.25}>
                  <a
                    href={waLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 rounded-2xl border border-[#25D366]/30 bg-[#25D366]/10 p-5 transition-all hover:-translate-y-1 hover:bg-[#25D366]/20"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#25D366] text-[#fff]">
                      <FaWhatsapp className="h-6 w-6" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs uppercase tracking-wider text-white/50">WhatsApp</span>
                      <span className="block font-semibold">{WHATSAPP_DISPLAY}</span>
                    </span>
                    <FiArrowUpRight className="text-white/50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </Reveal>
                <Reveal delay={0.3}>
                  <a
                    href={mailLink()}
                    className="group flex items-center gap-4 rounded-2xl border border-primary/30 bg-primary/10 p-5 transition-all hover:-translate-y-1 hover:bg-primary/20"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-brand text-white">
                      <FiMail className="h-6 w-6" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs uppercase tracking-wider text-white/50">Email</span>
                      <span className="block truncate font-semibold">{EMAIL}</span>
                    </span>
                    <FiArrowUpRight className="text-white/50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </Reveal>
              </div>
            </div>

            {/* Right: quick message form */}
            <Reveal delay={0.2}>
              <form onSubmit={sendWhatsApp} className="glass rounded-3xl p-6 sm:p-8">
                <h3 className="font-display text-2xl font-bold">Send us a message</h3>
                <p className="mt-1 text-sm text-white/50">It opens WhatsApp (or email) with your message ready.</p>

                <label className="mt-6 block text-sm font-medium text-white/70" htmlFor="c-name">
                  Your name
                </label>
                <input
                  id="c-name"
                  value={form.name}
                  onChange={set("name")}
                  placeholder="e.g. Riya Sharma"
                  className="mt-2 w-full rounded-xl border border-white/10 bg-ink/60 px-4 py-3 text-white placeholder-white/30 outline-none transition focus:border-primary/60 focus:ring-2 focus:ring-primary/20"
                />

                <p className="mt-5 text-sm font-medium text-white/70">I am a</p>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {roles.map((r) => (
                    <button
                      type="button"
                      key={r}
                      onClick={() => setForm((f) => ({ ...f, role: r }))}
                      className={`relative rounded-xl px-2 py-2.5 text-sm font-semibold transition-colors ${
                        form.role === r ? "text-white" : "bg-ink/60 text-white/[0.55] ring-1 ring-white/10 hover:text-white"
                      }`}
                    >
                      {form.role === r && (
                        <motion.span layoutId="role-pill" className="absolute inset-0 rounded-xl bg-gradient-brand" />
                      )}
                      <span className="relative">{r}</span>
                    </button>
                  ))}
                </div>

                <label className="mt-5 block text-sm font-medium text-white/70" htmlFor="c-msg">
                  Message
                </label>
                <textarea
                  id="c-msg"
                  rows={4}
                  value={form.message}
                  onChange={set("message")}
                  placeholder="Tell us about your goals, your brand, or the creator you're interested in…"
                  className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-ink/60 px-4 py-3 text-white placeholder-white/30 outline-none transition focus:border-primary/60 focus:ring-2 focus:ring-primary/20"
                />

                <div className="mt-6 flex flex-col gap-3 xs:flex-row">
                  <button type="submit" className="btn-primary flex-1">
                    <FaWhatsapp className="h-5 w-5" /> Send on WhatsApp
                  </button>
                  <button type="button" onClick={sendEmail} className="btn-ghost flex-1">
                    <FiSend /> Email
                  </button>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
