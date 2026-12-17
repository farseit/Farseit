"use client";

import { motion, MotionConfig, useMotionTemplate, useMotionValue } from "framer-motion";
import { ArrowRight, Check, Code2, LifeBuoy, MessagesSquare, Puzzle, ShieldCheck, TrendingUp } from "lucide-react";

const ease = [0.22, 1, 0.36, 1];

const reveal = {
  hidden: { opacity: 0, y: 26 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.65, ease, delay: i * 0.08 } }),
};

const view = { once: true, margin: "-70px" };

const tones = {
  signal: {
    icon: "bg-signal-soft text-signal group-hover:bg-signal group-hover:text-paper",
    bar: "bg-signal",
    glow: "rgba(255,106,26,0.10)",
  },
  brand: {
    icon: "bg-brand-light text-brand group-hover:bg-brand group-hover:text-paper",
    bar: "bg-brand",
    glow: "rgba(22,87,255,0.08)",
  },
};

const points = [
  {
    icon: Puzzle,
    tone: "signal",
    title: "Tailored, not templated",
    desc: "We scope every build around your actual workflow instead of forcing your business into a generic package.",
  },
  {
    icon: ShieldCheck,
    tone: "brand",
    title: "Security by default",
    desc: "Encrypted data, secure payment gateways, and sensible access controls are part of the build, not an add-on.",
  },
  {
    icon: TrendingUp,
    tone: "brand",
    title: "Built to grow",
    desc: "From your first hundred users to your first hundred thousand, the architecture is chosen to scale with you.",
  },
  {
    icon: MessagesSquare,
    tone: "signal",
    title: "Clear communication",
    desc: "You'll always know what's being built, what's next, and when to expect it, with no disappearing between milestones.",
  },
  {
    icon: LifeBuoy,
    tone: "signal",
    title: "Support after launch",
    desc: "We don't vanish on launch day. We monitor, fix and keep improving the product alongside you.",
  },
  {
    icon: Code2,
    tone: "brand",
    title: "Modern, maintainable code",
    desc: "Clean code on a modern stack, so your product stays easy to extend and never depends on one person.",
  },
];

const promises = ["Free consultation", "Reply within one business day", "Regular progress demos"];

export default function WhyUs() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="why-us" className="section-pad relative overflow-hidden bg-fsurface">
        <div className="absolute inset-0 bg-grid-pattern bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_70%_50%_at_50%_0%,black,transparent)]" />
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 top-10 h-80 w-80 rounded-full bg-signal/10 blur-3xl"
          animate={{ x: [0, -40, 0], y: [0, 30, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="container-x relative grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* ---------------------------------------------- left (sticky) */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <motion.span
                variants={reveal}
                initial="hidden"
                whileInView="show"
                viewport={view}
                className="eyebrow inline-flex items-center gap-2"
              >
                <span className="h-px w-8 bg-brand" />
                Why work with FarseIT
              </motion.span>

              <motion.h2
                variants={reveal}
                custom={1}
                initial="hidden"
                whileInView="show"
                viewport={view}
                className="mt-5 font-display text-3xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-4xl lg:text-[2.8rem]"
              >
                Built on <span className="text-brand">trust</span>, delivered with discipline
              </motion.h2>

              <motion.p
                variants={reveal}
                custom={2}
                initial="hidden"
                whileInView="show"
                viewport={view}
                className="mt-5 leading-relaxed text-slate"
              >
                A good product needs more than good code. It needs a team that listens first, communicates clearly and
                stays with you after launch.
              </motion.p>

              <motion.ul
                variants={reveal}
                custom={3}
                initial="hidden"
                whileInView="show"
                viewport={view}
                className="mt-7 space-y-3"
              >
                {promises.map((p) => (
                  <li key={p} className="flex items-center gap-3 text-sm text-ink">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-signal-soft text-signal">
                      <Check size={12} strokeWidth={3} />
                    </span>
                    {p}
                  </li>
                ))}
              </motion.ul>

              <motion.div
                variants={reveal}
                custom={4}
                initial="hidden"
                whileInView="show"
                viewport={view}
                className="mt-8"
              >
                <motion.a
                  href="#contact"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="f-btn-accent group shadow-[0_12px_28px_-12px_rgba(255,106,26,0.7)]"
                >
                  Start a project
                  <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
                </motion.a>
              </motion.div>
            </div>
          </div>

          {/* ---------------------------------------------- right (cards) */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
            {points.map((p, i) => (
              <PointCard key={p.title} p={p} i={i} />
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

/* ------------------------------------------------------------------ */

function PointCard({ p, i }) {
  const t = tones[p.tone];
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const spotlight = useMotionTemplate`radial-gradient(300px circle at ${x}px ${y}px, ${t.glow}, transparent 70%)`;

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
  };

  return (
    <motion.div
      variants={reveal}
      custom={i % 2}
      initial="hidden"
      whileInView="show"
      viewport={view}
      whileHover={{ y: -5 }}
      onMouseMove={onMove}
      className="group relative overflow-hidden rounded-2xl border border-line bg-paper p-7 transition-shadow duration-300 hover:shadow-[0_28px_60px_-30px_rgba(11,14,20,0.3)]"
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: spotlight }}
      />
      <span
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100 ${t.bar}`}
      />

      <div className="relative flex items-start justify-between">
        <span
          className={`flex h-12 w-12 items-center justify-center rounded-xl transition-all duration-300 group-hover:rotate-[-6deg] group-hover:scale-110 ${t.icon}`}
        >
          <p.icon size={22} />
        </span>
        <span className="font-mono text-sm text-slate-light">0{i + 1}</span>
      </div>

      <h3 className="relative mt-6 font-display text-xl font-semibold text-ink">{p.title}</h3>
      <p className="relative mt-2.5 text-sm leading-relaxed text-slate">{p.desc}</p>
    </motion.div>
  );
}