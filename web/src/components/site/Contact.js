"use client";

import { useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { ArrowRight, Facebook, Loader2, Mail, Phone, Twitter } from "lucide-react";

const CONTACT_ENDPOINT = "/api/contact";

const ease = [0.22, 1, 0.36, 1];

const reveal = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.65, ease, delay: i * 0.09 } }),
};

const view = { once: true, margin: "-80px" };

const projectTypes = ["SaaS product", "Website", "Mobile app", "Custom software", "Farse AI", "Not sure yet"];

const info = [
  { icon: Mail, label: "Email", value: "info@farseit.com", href: "mailto:info@farseit.com" },
  { icon: Phone, label: "Phone", value: "01761402081", href: "tel:+8801761402081" },
];

const next = [
  { title: "We review your message", desc: "Our team reads every request personally." },
  { title: "A short call", desc: "We learn about your workflow and goals." },
  { title: "A clear plan and quote", desc: "You get scope, timeline and price, no surprises." },
];

const input =
  "mt-2 w-full rounded-lg border border-line bg-paper px-4 py-3 text-sm text-ink placeholder:text-slate-light transition focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/10";

export default function Contact() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [type, setType] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);

    // spam trap: real users never fill this hidden field
    if (fd.get("website")) return;

    setStatus("sending");
    try {
      const res = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fd.get("name"),
          email: fd.get("email"),
          phone: fd.get("phone"),
          projectType: type,
          message: fd.get("message"),
        }),
      });
      if (!res.ok) throw new Error("Request failed");
      form.reset();
      setType("");
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <section id="contact" className="section-pad relative overflow-hidden bg-paper">
        <div className="absolute inset-0 bg-grid-pattern bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_70%_50%_at_50%_0%,black,transparent)]" />
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-signal/10 blur-3xl"
          animate={{ x: [0, 40, 0], y: [0, -24, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="container-x relative grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* ================================================ left */}
          <div className="lg:col-span-5">
            <motion.span
              variants={reveal}
              initial="hidden"
              whileInView="show"
              viewport={view}
              className="eyebrow inline-flex items-center gap-2"
            >
              <span className="h-px w-8 bg-brand" />
              Get in touch
            </motion.span>

            <motion.h2
              variants={reveal}
              custom={1}
              initial="hidden"
              whileInView="show"
              viewport={view}
              className="mt-5 font-display text-3xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-4xl lg:text-[3rem]"
            >
              Tell us what you&rsquo;re <span className="text-brand">building</span>
            </motion.h2>

            <motion.p
              variants={reveal}
              custom={2}
              initial="hidden"
              whileInView="show"
              viewport={view}
              className="mt-5 max-w-md leading-relaxed text-slate"
            >
              Share a few details about your project and we&rsquo;ll get back to you with next steps within one
              business day.
            </motion.p>

            <motion.span
              variants={reveal}
              custom={3}
              initial="hidden"
              whileInView="show"
              viewport={view}
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-line bg-fsurface px-3.5 py-1.5 text-xs font-medium text-slate"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              We reply within one business day
            </motion.span>

            {/* contact cards */}
            <div className="mt-8 space-y-3">
              {info.map((c, i) => (
                <motion.a
                  key={c.label}
                  href={c.href}
                  variants={reveal}
                  custom={i + 4}
                  initial="hidden"
                  whileInView="show"
                  viewport={view}
                  whileHover={{ x: 4 }}
                  className="group flex items-center gap-4 rounded-xl border border-line bg-paper p-4 transition-shadow hover:shadow-[0_18px_40px_-24px_rgba(11,14,20,0.3)]"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-light text-brand transition-colors group-hover:bg-brand group-hover:text-paper">
                    <c.icon size={19} />
                  </span>
                  <span className="leading-tight">
                    <span className="block text-xs text-slate-light">{c.label}</span>
                    <span className="mt-1 block font-medium text-ink">{c.value}</span>
                  </span>
                  <ArrowRight
                    size={16}
                    className="ml-auto text-slate-light transition-all duration-200 group-hover:translate-x-1 group-hover:text-brand"
                  />
                </motion.a>
              ))}

              <motion.div
                variants={reveal}
                custom={6}
                initial="hidden"
                whileInView="show"
                viewport={view}
                className="flex items-center gap-3 pt-2"
              >
                <span className="text-xs text-slate-light">Follow us</span>
                {[
                  { icon: Facebook, label: "Facebook", href: "#" },
                  { icon: Twitter, label: "Twitter", href: "#" },
                ].map((s) => (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    whileHover={{ y: -3 }}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-slate transition-colors hover:border-brand hover:text-brand"
                  >
                    <s.icon size={17} />
                  </motion.a>
                ))}
              </motion.div>
            </div>

            {/* what happens next */}
            <motion.div
              variants={reveal}
              custom={7}
              initial="hidden"
              whileInView="show"
              viewport={view}
              className="mt-10 rounded-2xl border border-line bg-fsurface p-6"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-light">What happens next</p>
              <ol className="mt-5 space-y-5">
                {next.map((n, i) => (
                  <li key={n.title} className="flex gap-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-paper font-mono text-xs font-medium text-brand shadow-sm ring-1 ring-line">
                      {i + 1}
                    </span>
                    <span className="leading-tight">
                      <span className="block text-sm font-semibold text-ink">{n.title}</span>
                      <span className="mt-1 block text-sm text-slate">{n.desc}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </motion.div>
          </div>

          {/* ================================================ right: form */}
          <motion.div
            variants={reveal}
            custom={2}
            initial="hidden"
            whileInView="show"
            viewport={view}
            className="lg:col-span-7"
          >
            <div className="relative overflow-hidden rounded-2xl border border-line bg-paper p-6 shadow-[0_30px_70px_-40px_rgba(11,14,20,0.35)] sm:p-8 md:p-10">
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-signal via-signal/40 to-brand" />

              <AnimatePresence mode="wait">
                {status === "sent" ? (
                  <SuccessView key="sent" onReset={() => setStatus("idle")} />
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h3 className="font-display text-xl font-semibold text-ink">Start your project</h3>
                    <p className="mt-1 text-sm text-slate">Fields marked * are required.</p>

                    <div className="mt-7 grid gap-5 sm:grid-cols-2">
                      <label className="block">
                        <span className="text-sm font-medium text-ink">Name *</span>
                        <input required type="text" name="name" autoComplete="name" placeholder="Your name" className={input} />
                      </label>
                      <label className="block">
                        <span className="text-sm font-medium text-ink">Email *</span>
                        <input
                          required
                          type="email"
                          name="email"
                          autoComplete="email"
                          placeholder="you@company.com"
                          className={input}
                        />
                      </label>
                    </div>

                    <label className="mt-5 block">
                      <span className="text-sm font-medium text-ink">
                        Phone <span className="font-normal text-slate-light">(optional)</span>
                      </span>
                      <input type="tel" name="phone" autoComplete="tel" placeholder="01XXXXXXXXX" className={input} />
                    </label>

                    {/* project type chips */}
                    <fieldset className="mt-6">
                      <legend className="text-sm font-medium text-ink">What do you need?</legend>
                      <div className="mt-3 flex flex-wrap gap-2.5">
                        {projectTypes.map((t) => {
                          const active = type === t;
                          return (
                            <motion.button
                              key={t}
                              type="button"
                              aria-pressed={active}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => setType(active ? "" : t)}
                              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                                active
                                  ? "border-brand bg-brand text-paper shadow-[0_8px_20px_-10px_rgba(22,87,255,0.7)]"
                                  : "border-line bg-paper text-slate hover:border-brand/50 hover:text-ink"
                              }`}
                            >
                              {t}
                            </motion.button>
                          );
                        })}
                      </div>
                    </fieldset>

                    <label className="mt-6 block">
                      <span className="text-sm font-medium text-ink">Message *</span>
                      <textarea
                        required
                        name="message"
                        rows={5}
                        placeholder="What are you looking to build? Tell us about your business, your users and your timeline."
                        className={`${input} resize-y`}
                      />
                    </label>

                    {/* spam trap */}
                    <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
                      <label>
                        Website
                        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
                      </label>
                    </div>

                    <div className="mt-7 flex flex-wrap items-center gap-4">
                      <motion.button
                        type="submit"
                        disabled={status === "sending"}
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        className="f-btn-accent group w-full shadow-[0_12px_28px_-12px_rgba(255,106,26,0.7)] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                      >
                        {status === "sending" ? (
                          <>
                            <Loader2 size={16} className="animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>
                            Send message
                            <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
                          </>
                        )}
                      </motion.button>
                      <span className="text-xs text-slate-light">Your details stay private. No spam, ever.</span>
                    </div>

                    <AnimatePresence>
                      {status === "error" && (
                        <motion.p
                          role="alert"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="mt-5 overflow-hidden rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                        >
                          Sorry, we couldn&rsquo;t send your message. Please email us at{" "}
                          <a href="mailto:info@farseit.com" className="font-semibold underline">
                            info@farseit.com
                          </a>{" "}
                          or call 01761402081.
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}

/* ------------------------------------------------------------------ */

function SuccessView({ onReset }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease }}
      className="flex min-h-[420px] flex-col items-center justify-center text-center"
      role="status"
    >
      <motion.span
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }}
        className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50"
      >
        <svg viewBox="0 0 24 24" className="h-10 w-10 text-emerald-600" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <motion.path
            d="M5 12.5l4.5 4.5L19 7.5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.35 }}
          />
        </svg>
      </motion.span>
      <h3 className="mt-6 font-display text-2xl font-semibold text-ink">Message sent</h3>
      <p className="mt-2 max-w-sm text-slate">
        Thank you. We have received your details and will reply within one business day.
      </p>
      <button onClick={onReset} className="f-btn-secondary mt-8">
        Send another message
      </button>
    </motion.div>
  );
}