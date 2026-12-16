"use client";

import { motion, MotionConfig } from "framer-motion";
import { ArrowUpRight, Quote } from "lucide-react";

const ease = [0.22, 1, 0.36, 1];

const reveal = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.7, ease, delay: i * 0.1 } }),
};

const view = { once: true, margin: "-80px" };

const initials = (name = "") =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w.charAt(0).toUpperCase())
    .join("");

export default function TestimonialsView({ items }) {
  const gridClass =
    items.length === 1
      ? "mx-auto max-w-xl"
      : items.length === 2
        ? "mx-auto max-w-4xl md:grid-cols-2"
        : "md:grid-cols-2 lg:grid-cols-3";

  return (
    <MotionConfig reducedMotion="user">
      <section id="testimonials" className="section-pad relative overflow-hidden border-y border-line bg-paper">
        <div className="absolute inset-0 bg-grid-pattern bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_70%_50%_at_50%_0%,black,transparent)]" />

        <div className="container-x relative">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="show"
            viewport={view}
            className="mx-auto max-w-2xl text-center"
          >
            <span className="eyebrow inline-flex items-center gap-2">
              <span className="h-px w-8 bg-brand" />
              Client feedback
              <span className="h-px w-8 bg-brand" />
            </span>
            <h2 className="mt-5 font-display text-3xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-4xl lg:text-[3rem]">
              What our <span className="text-brand">clients</span> say
            </h2>
            <p className="mt-4 text-slate">Real words from the people we have built products for.</p>
          </motion.div>

          <div className={`mt-14 grid gap-6 ${gridClass}`}>
            {items.map((it, i) => (
              <motion.article
                key={it.id}
                variants={reveal}
                custom={i % 3}
                initial="hidden"
                whileInView="show"
                viewport={view}
                whileHover={{ y: -6 }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-paper shadow-[0_1px_2px_rgba(11,14,20,0.04)] transition-shadow duration-300 hover:shadow-[0_28px_60px_-30px_rgba(11,14,20,0.3)]"
              >
                {/* project image */}
                <div className="relative aspect-[16/10] overflow-hidden bg-fsurface">
                  {it.imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={it.imageUrl}
                      alt={it.projectName}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="grid h-full w-full place-items-center bg-gradient-to-br from-brand-light via-paper to-signal-soft">
                      <span className="font-display text-6xl font-semibold text-brand/30">
                        {it.projectName.charAt(0).toUpperCase()}
                      </span>
                    </div>
                  )}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/20 to-transparent"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6 md:p-7">
                  {/* project name + link */}
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display text-lg font-semibold text-ink">{it.projectName}</h3>
                    {it.projectUrl && (
                      <a
                        href={it.projectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${it.projectName}`}
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-slate transition-all duration-200 hover:border-signal hover:bg-signal hover:text-paper"
                      >
                        <ArrowUpRight size={15} />
                      </a>
                    )}
                  </div>

                  {/* message */}
                  <div className="relative mt-4 flex-1">
                    <Quote size={22} className="text-signal/40" />
                    <p className="mt-2 leading-relaxed text-slate">{it.message}</p>
                  </div>

                  {/* owner */}
                  <div className="mt-6 flex items-center gap-3 border-t border-line pt-5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-light font-display text-sm font-semibold text-brand">
                      {initials(it.ownerName)}
                    </span>
                    <span className="leading-tight">
                      <span className="block text-sm font-semibold text-ink">{it.ownerName}</span>
                      {it.designation && <span className="mt-0.5 block text-xs text-slate">{it.designation}</span>}
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}