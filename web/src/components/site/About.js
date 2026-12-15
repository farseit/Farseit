"use client";

import { motion, MotionConfig } from "framer-motion";
import { ArrowRight, Compass, ShieldCheck, Users, Wrench } from "lucide-react";

const ease = [0.22, 1, 0.36, 1];

const reveal = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.65, ease, delay: i * 0.08 } }),
};

const view = { once: true, margin: "-80px" };

const cards = [
  {
    icon: ShieldCheck,
    title: "Secure and scalable",
    desc: "Role-based access, encrypted secrets and multi-tenant architecture are designed in from day one, not added later.",
  },
  {
    icon: Wrench,
    title: "Maintainable by design",
    desc: "Clean code on a modern stack, so your product stays easy to extend and fix long after launch.",
  },
  {
    icon: Users,
    title: "Long-term partnership",
    desc: "Clear communication, regular demos and support after launch. We act as your technology team, not a one-off vendor.",
  },
];

const steps = [
  { n: "01", title: "Discover", desc: "We learn your workflow, users and goals." },
  { n: "02", title: "Design", desc: "We plan the flows, screens and architecture." },
  { n: "03", title: "Build", desc: "We develop in short cycles with regular demos." },
  { n: "04", title: "Launch and support", desc: "We deploy, monitor and keep improving." },
];

const layers = [
  { label: "Experience", dot: "bg-signal", chips: ["Next.js", "Angular", "React Native"] },
  { label: "Platform", dot: "bg-brand", chips: ["NestJS", "GraphQL"] },
  { label: "Data", dot: "bg-ink", chips: ["PostgreSQL", "SQLite"] },
];

export default function About() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="about" className="section-pad relative overflow-hidden border-b border-line bg-fsurface">
        {/* background */}
        <div className="absolute inset-0 bg-grid-pattern bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]" />
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-brand/10 blur-3xl"
          animate={{ x: [0, 40, 0], y: [0, 24, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-signal/10 blur-3xl"
          animate={{ x: [0, -40, 0], y: [0, -24, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="container-x relative">
          {/* ---------------------------------------------- intro */}
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
            <motion.div className="lg:col-span-7" variants={reveal} initial="hidden" whileInView="show" viewport={view}>
              <span className="eyebrow inline-flex items-center gap-2">
                <span className="h-px w-8 bg-brand" />
                About FarseIT
              </span>
              <h2 className="mt-5 font-display text-3xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-4xl lg:text-[3.1rem]">
                A software company that builds <span className="text-brand">products</span>, not just pages.
              </h2>
            </motion.div>

            <motion.div
              className="lg:col-span-5"
              variants={reveal}
              custom={1}
              initial="hidden"
              whileInView="show"
              viewport={view}
            >
              <p className="leading-relaxed text-slate">
                FarseIT builds SaaS platforms, websites, mobile apps and custom software for businesses, schools and
                growing teams. Every project starts with your workflow, not a template, and we stay close after launch
                so the product keeps getting better.
              </p>
              <motion.a
                href="#contact"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="f-btn-accent group mt-6 shadow-[0_12px_28px_-12px_rgba(255,106,26,0.7)]"
              >
                Start a project
                <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
              </motion.a>
            </motion.div>
          </div>

          {/* ---------------------------------------------- bento */}
          <div className="mt-16 grid gap-5 lg:grid-cols-12">
            {/* big card with stack visual */}
            <motion.div
              variants={reveal}
              initial="hidden"
              whileInView="show"
              viewport={view}
              className="rounded-2xl border border-line bg-paper p-6 shadow-[0_20px_45px_-30px_rgba(11,14,20,0.25)] md:p-8 lg:col-span-7 lg:row-span-3"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-light text-brand">
                <Compass size={20} />
              </span>
              <h3 className="mt-5 font-display text-2xl font-semibold text-ink">Product thinking</h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-slate">
                We start with the problem and the people using the product, then design the simplest thing that solves
                it. Every layer is planned together, from the screen to the database.
              </p>
              <StackVisual />
            </motion.div>

            {/* small cards */}
            {cards.map((c, i) => (
              <motion.div
                key={c.title}
                variants={reveal}
                custom={i + 1}
                initial="hidden"
                whileInView="show"
                viewport={view}
                whileHover={{ y: -3 }}
                className="flex gap-4 rounded-2xl border border-line bg-paper p-6 transition-shadow hover:shadow-[0_20px_45px_-25px_rgba(11,14,20,0.25)] lg:col-span-5"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-signal-soft text-signal">
                  <c.icon size={20} />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-ink">{c.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate">{c.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* ---------------------------------------------- process */}
          <div className="mt-20">
            <motion.div variants={reveal} initial="hidden" whileInView="show" viewport={view}>
              <span className="eyebrow">How we work</span>
              <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                A clear process from first call to launch day
              </h3>
            </motion.div>

            <ol className="relative mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {/* base line + animated progress line (desktop) */}
              <div aria-hidden="true" className="absolute left-0 right-0 top-5 hidden h-px bg-line lg:block" />
              <motion.div
                aria-hidden="true"
                className="absolute left-0 right-0 top-5 hidden h-px origin-left bg-gradient-to-r from-signal via-signal/50 to-brand lg:block"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={view}
                transition={{ duration: 1.4, ease, delay: 0.2 }}
              />
              {steps.map((s, i) => (
                <motion.li
                  key={s.n}
                  variants={reveal}
                  custom={i + 1}
                  initial="hidden"
                  whileInView="show"
                  viewport={view}
                  className="relative"
                >
                  <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-line bg-paper font-mono text-xs font-medium text-ink shadow-[0_0_0_6px_#F5F7FA]">
                    {s.n}
                  </span>
                  <h4 className="mt-5 font-display text-base font-semibold text-ink">{s.title}</h4>
                  <p className="mt-1.5 max-w-[16rem] text-sm leading-relaxed text-slate">{s.desc}</p>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

/* ------------------------------------------------------------------ */

function StackVisual() {
  return (
    <div className="mt-8">
      {layers.map((l, i) => (
        <div key={l.label}>
          <motion.div
            variants={reveal}
            custom={i + 1}
            initial="hidden"
            whileInView="show"
            viewport={view}
            className="rounded-xl border border-line bg-fsurface p-4"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-light">{l.label}</span>
              <span className={`h-2 w-2 rounded-full ${l.dot}`} />
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {l.chips.map((c) => (
                <span
                  key={c}
                  className="rounded-md border border-line bg-paper px-2.5 py-1 text-xs font-medium text-ink shadow-sm"
                >
                  {c}
                </span>
              ))}
            </div>
          </motion.div>

          {i < layers.length - 1 && (
            <div className="relative mx-auto h-7 w-px bg-line" aria-hidden="true">
              <motion.span
                className="absolute left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-signal"
                animate={{ top: ["0%", "100%"], opacity: [0, 1, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut", delay: i * 0.6 }}
              />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}