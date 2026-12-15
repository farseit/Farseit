"use client";

import { motion, MotionConfig, useMotionTemplate, useMotionValue } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check, Code2, Globe, Layers, Smartphone } from "lucide-react";

const ease = [0.22, 1, 0.36, 1];

const reveal = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.7, ease, delay: i * 0.1 } }),
};

const view = { once: true, margin: "-80px" };

const tones = {
  signal: {
    icon: "bg-signal-soft text-signal group-hover:bg-signal group-hover:text-paper",
    bar: "bg-signal",
    check: "bg-signal-soft text-signal",
    link: "text-signal",
    glow: "rgba(255,106,26,0.10)",
  },
  brand: {
    icon: "bg-brand-light text-brand group-hover:bg-brand group-hover:text-paper",
    bar: "bg-brand",
    check: "bg-brand-light text-brand",
    link: "text-brand",
    glow: "rgba(22,87,255,0.08)",
  },
};

const services = [
  {
    icon: Layers,
    tone: "signal",
    title: "SaaS products",
    desc: "Multi-tenant subscription platforms with user roles, billing and dashboards, built to onboard customers and grow with them.",
    points: ["Multi-tenant architecture", "Subscription plans and billing", "Admin and analytics dashboards"],
    tech: ["Next.js", "NestJS", "GraphQL", "PostgreSQL"],
  },
  {
    icon: Globe,
    tone: "brand",
    title: "Websites",
    desc: "Fast, SEO-ready business websites, online stores and school sites that load quickly and turn visitors into customers.",
    points: ["E-commerce with secure checkout", "Company and school websites", "Admin panel to manage content"],
    tech: ["Next.js", "Angular", "NestJS"],
  },
  {
    icon: Smartphone,
    tone: "brand",
    title: "Mobile apps",
    desc: "Android and iOS apps from one codebase, connected to your backend and designed to work smoothly on real phones.",
    points: ["Android and iOS from one codebase", "Push notifications", "Secure login and offline-friendly data"],
    tech: ["React Native", "GraphQL", "SQLite"],
  },
  {
    icon: Code2,
    tone: "signal",
    title: "Custom software",
    desc: "Internal tools that replace spreadsheets and manual work, with approvals, reports and records your team can rely on.",
    points: ["Workflow automation", "Reports and dashboards", "Integrations with your existing tools"],
    tech: ["NestJS", "PostgreSQL", "SQLite"],
  },
];

export default function Services() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="services" className="section-pad relative overflow-hidden bg-paper">
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-brand/5 blur-3xl"
          animate={{ x: [0, -40, 0], y: [0, 30, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="container-x relative">
          {/* ---------------------------------------------- header */}
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-16">
            <motion.div className="lg:col-span-7" variants={reveal} initial="hidden" whileInView="show" viewport={view}>
              <span className="eyebrow inline-flex items-center gap-2">
                <span className="h-px w-8 bg-brand" />
                What we build
              </span>
              <h2 className="mt-5 font-display text-3xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-4xl lg:text-[3rem]">
                Everything you need to launch and grow a <span className="text-brand">digital product</span>.
              </h2>
            </motion.div>
            <motion.p
              className="leading-relaxed text-slate lg:col-span-5"
              variants={reveal}
              custom={1}
              initial="hidden"
              whileInView="show"
              viewport={view}
            >
              Four things we build, one connected process. We understand your operation first, then build the product
              that fits it.
            </motion.p>
          </div>

          {/* ---------------------------------------------- cards */}
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {services.map((s, i) => (
              <ServiceCard key={s.title} s={s} i={i} />
            ))}
          </div>

          {/* ---------------------------------------------- CTA strip */}
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="show"
            viewport={view}
            className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl border border-line bg-fsurface p-6 md:flex-row md:items-center md:p-8"
          >
            <div>
              <h3 className="font-display text-xl font-semibold text-ink">Not sure what you need?</h3>
              <p className="mt-1 text-sm text-slate">
                Tell us about your workflow and we will recommend the right approach, free of charge.
              </p>
            </div>
            <motion.a href="#contact" whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} className="f-btn-primary group shrink-0">
              Talk to our team
              <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
            </motion.a>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}

/* ------------------------------------------------------------------ */

function ServiceCard({ s, i }) {
  const t = tones[s.tone];
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const spotlight = useMotionTemplate`radial-gradient(340px circle at ${x}px ${y}px, ${t.glow}, transparent 70%)`;

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
  };

  return (
    <motion.article
      variants={reveal}
      custom={i % 2}
      initial="hidden"
      whileInView="show"
      viewport={view}
      whileHover={{ y: -6 }}
      onMouseMove={onMove}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-paper p-7 shadow-[0_1px_2px_rgba(11,14,20,0.04)] transition-shadow duration-300 hover:shadow-[0_28px_60px_-30px_rgba(11,14,20,0.3)] md:p-8"
    >
      {/* mouse spotlight */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: spotlight }}
      />
      {/* top accent bar */}
      <span
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100 ${t.bar}`}
      />

      <div className="relative flex items-start justify-between">
        <span
          className={`flex h-12 w-12 items-center justify-center rounded-xl transition-all duration-300 group-hover:rotate-[-6deg] group-hover:scale-110 ${t.icon}`}
        >
          <s.icon size={22} />
        </span>
        <span className="font-mono text-sm text-slate-light">0{i + 1}</span>
      </div>

      <h3 className="relative mt-6 font-display text-2xl font-semibold text-ink">{s.title}</h3>
      <p className="relative mt-3 leading-relaxed text-slate">{s.desc}</p>

      <ul className="relative mt-6 space-y-3">
        {s.points.map((p, k) => (
          <motion.li
            key={p}
            className="flex items-center gap-3 text-sm text-ink"
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={view}
            transition={{ duration: 0.5, ease, delay: 0.3 + k * 0.1 }}
          >
            <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${t.check}`}>
              <Check size={12} strokeWidth={3} />
            </span>
            {p}
          </motion.li>
        ))}
      </ul>

      <div className="relative mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
        <div className="flex flex-wrap gap-2">
          {s.tech.map((c) => (
            <span key={c} className="rounded-md border border-line bg-fsurface px-2.5 py-1 text-xs font-medium text-slate">
              {c}
            </span>
          ))}
        </div>
        <a href="#contact" className={`inline-flex items-center gap-1 text-sm font-semibold ${t.link}`}>
          Discuss your project
          <ArrowUpRight
            size={15}
            className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </a>
      </div>
    </motion.article>
  );
}