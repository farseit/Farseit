"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { ArrowUpRight, Star } from "lucide-react";

const ease = [0.22, 1, 0.36, 1];

const reveal = {
  hidden: { opacity: 0, y: 26 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.65, ease, delay: i * 0.09 } }),
};

const view = { once: true, margin: "-80px" };

const LABELS = {
  saas: "SaaS products",
  website: "Websites",
  mobile: "Mobile apps",
  custom: "Custom software",
};

export default function ProjectsView({ items }) {
  const [filter, setFilter] = useState("all");

  // shudhu je category-te project ache oi gulor tab dekhabe
  const tabs = useMemo(() => {
    const present = Object.keys(LABELS).filter((k) => items.some((p) => p.category === k));
    return [{ key: "all", label: "All" }, ...present.map((k) => ({ key: k, label: LABELS[k] }))];
  }, [items]);

  const shown = filter === "all" ? items : items.filter((p) => p.category === filter);

  return (
    <MotionConfig reducedMotion="user">
      <section id="work" className="section-pad relative overflow-hidden bg-fsurface">
        <div className="absolute inset-0 bg-grid-pattern bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_70%_50%_at_50%_0%,black,transparent)]" />
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 top-24 h-80 w-80 rounded-full bg-brand/10 blur-3xl"
          animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="container-x relative">
          {/* ---------------------------------------------- header */}
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-16">
            <motion.div className="lg:col-span-7" variants={reveal} initial="hidden" whileInView="show" viewport={view}>
              <span className="eyebrow inline-flex items-center gap-2">
                <span className="h-px w-8 bg-brand" />
                Our work
              </span>
              <h2 className="mt-5 font-display text-3xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-4xl lg:text-[3rem]">
                Products we have <span className="text-brand">built and shipped</span>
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
              A selection of platforms, websites and apps we designed and engineered for real businesses.
            </motion.p>
          </div>

          {/* ---------------------------------------------- filter tabs */}
          {tabs.length > 2 && (
            <motion.div
              variants={reveal}
              custom={2}
              initial="hidden"
              whileInView="show"
              viewport={view}
              className="mt-10 flex flex-wrap gap-2"
            >
              {tabs.map((t) => {
                const active = filter === t.key;
                return (
                  <button
                    key={t.key}
                    type="button"
                    onClick={() => setFilter(t.key)}
                    aria-pressed={active}
                    className={`relative rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                      active ? "border-transparent text-paper" : "border-line bg-paper text-slate hover:border-brand/40 hover:text-ink"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="work-tab"
                        className="absolute inset-0 rounded-full bg-ink shadow-[0_8px_20px_-10px_rgba(11,14,20,0.6)]"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className="relative">{t.label}</span>
                  </button>
                );
              })}
            </motion.div>
          )}

          {/* ---------------------------------------------- cards */}
          <motion.div layout className="mt-10 grid grid-flow-dense gap-6 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {shown.map((p, i) => (
                <ProjectCard key={p.id} p={p} i={i} />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}

/* ------------------------------------------------------------------ */

function ProjectCard({ p, i }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.2 } }}
      transition={{ duration: 0.6, ease, delay: (i % 3) * 0.08 }}
      whileHover={{ y: -6 }}
      className={`group flex flex-col overflow-hidden rounded-2xl border border-line bg-paper shadow-[0_1px_2px_rgba(11,14,20,0.04)] transition-shadow duration-300 hover:shadow-[0_28px_60px_-30px_rgba(11,14,20,0.3)] ${
        p.featured ? "lg:col-span-2" : ""
      }`}
    >
      {/* cover */}
      <div className={`relative overflow-hidden bg-fsurface ${p.featured ? "aspect-[16/9]" : "aspect-[16/10]"}`}>
        {p.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={p.imageUrl}
            alt={p.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="grid h-full w-full place-items-center bg-gradient-to-br from-brand-light via-paper to-signal-soft">
            <span className="font-display text-6xl font-semibold text-brand/30">{p.name.charAt(0).toUpperCase()}</span>
          </div>
        )}
        <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/20 to-transparent" />

        <div className="absolute left-4 top-4 flex gap-2">
          <span className="rounded-full bg-paper/90 px-3 py-1 text-xs font-semibold text-ink shadow-sm backdrop-blur">
            {LABELS[p.category] || p.category}
          </span>
          {p.featured && (
            <span className="inline-flex items-center gap-1 rounded-full bg-signal px-3 py-1 text-xs font-semibold text-white shadow-sm">
              <Star size={12} fill="currentColor" /> Featured
            </span>
          )}
        </div>
      </div>

      {/* body */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-xl font-semibold text-ink">{p.name}</h3>
          {p.liveUrl && (
            <a
              href={p.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${p.name}`}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-slate transition-all duration-200 hover:border-signal hover:bg-signal hover:text-paper"
            >
              <ArrowUpRight size={16} />
            </a>
          )}
        </div>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate">{p.summary}</p>

        {p.techStack?.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2 border-t border-line pt-4">
            {p.techStack.slice(0, 6).map((t) => (
              <span key={t} className="rounded-md border border-line bg-fsurface px-2.5 py-1 text-xs font-medium text-slate">
                {t}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.article>
  );
}