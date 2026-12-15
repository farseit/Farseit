"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, MotionConfig, useInView } from "framer-motion";
import { ArrowRight, Code2, Globe, Layers, Smartphone } from "lucide-react";

const ease = [0.22, 1, 0.36, 1];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease } },
};

const wordReveal = {
  hidden: { y: "110%" },
  show: { y: 0, transition: { duration: 0.75, ease } },
};

const headline = ["We", "connect", "the", "dots", "between", "your", "business", "and", "a", "platform"];
const highlight = ["built", "to", "last."];

export default function Hero() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="home" className="relative overflow-hidden border-b border-line bg-paper">
        {/* grid + glow background */}
        <div className="absolute inset-0 bg-grid-pattern bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,black,transparent)]" />
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-brand/10 blur-3xl"
          animate={{ x: [0, 40, 0], y: [0, 24, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-signal/10 blur-3xl"
          animate={{ x: [0, -40, 0], y: [0, -24, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="container-x relative grid gap-10 pb-14 pt-10 md:grid-cols-2 md:items-center md:gap-8 md:pb-16 md:pt-14">
          {/* ---------------------------------------------------- left */}
          <motion.div variants={container} initial="hidden" animate="show">
            <motion.span
              variants={fadeUp}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-paper/80 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-brand shadow-sm backdrop-blur"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
              </span>
              SaaS, web &amp; app development
            </motion.span>

            <h1 className="isolate mt-5 font-display text-[2.4rem] font-semibold leading-[1.12] tracking-tight text-ink sm:text-5xl lg:text-[3.1rem] xl:text-[3.3rem]">
              {headline.map((w, i) => (
                <span key={i} className="-mb-[0.12em] mr-[0.25em] inline-block overflow-hidden pb-[0.12em] align-bottom">
                  <motion.span variants={wordReveal} className="inline-block">
                    {w}
                  </motion.span>
                </span>
              ))}
              <span className="relative inline-block whitespace-nowrap">
                {highlight.map((w, i) => (
                  <span
                    key={i}
                    className="-mb-[0.12em] mr-[0.25em] inline-block overflow-hidden pb-[0.12em] align-bottom last:mr-0"
                  >
                    <motion.span variants={wordReveal} className="inline-block text-brand">
                      {w}
                    </motion.span>
                  </span>
                ))}
                <motion.span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-[0.1em] -z-10 h-[0.28em] origin-left rounded-sm bg-signal/25"
                  variants={{
                    hidden: { scaleX: 0 },
                    show: { scaleX: 1, transition: { duration: 0.9, ease, delay: 0.8 } },
                  }}
                />
              </span>
            </h1>

            <motion.p variants={fadeUp} className="mt-5 max-w-xl text-base leading-relaxed text-slate">
              FarseIT is a software company. We design and build SaaS platforms, business websites, mobile apps and
              custom software — from the first sketch to launch day, and long after.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-7 flex flex-wrap items-center gap-3">
              <motion.a
                href="#contact"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="f-btn-accent group shadow-[0_12px_28px_-12px_rgba(255,106,26,0.7)]"
              >
                Get a free consultation
                <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
              </motion.a>
              <motion.a href="#farse-ai" whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} className="f-btn-secondary">
                Meet Farse AI chatbot
              </motion.a>
            </motion.div>

            <motion.dl variants={fadeUp} className="mt-9 grid max-w-md grid-cols-3 gap-6 border-t border-line pt-6">
              <Stat to={1} suffix="+" label="Years shipping products" />
              <Stat to={9} suffix="+" label="Projects delivered" />
              <Stat to={4} label="Types of products we build" />
            </motion.dl>
          </motion.div>

          {/* ---------------------------------------------------- right */}
          <div className="relative mx-auto aspect-square w-full max-w-[30rem]">
            <div className="absolute inset-[6%] rounded-full border border-line bg-gradient-to-b from-white to-fsurface shadow-[0_30px_80px_-40px_rgba(11,14,20,0.25)]" />
            <ConnectionGraphic />

            <FloatCard
              icon={Layers}
              tone="signal"
              title="SaaS products"
              text="Multi-user subscription platforms"
              delay={0.8}
              className="left-0 top-[2%]"
            />
            <FloatCard
              icon={Globe}
              tone="brand"
              title="Websites"
              text="Stores, company & school sites"
              delay={1.0}
              className="right-0 top-[16%]"
            />
            <FloatCard
              icon={Smartphone}
              tone="ink"
              title="Mobile apps"
              text="Android & iOS apps"
              delay={1.2}
              className="left-0 top-[46%]"
            />
            <FloatCard
              icon={Code2}
              tone="signal"
              title="Custom software"
              text="Internal tools & automation"
              delay={1.4}
              className="bottom-[2%] right-0"
            />
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

/* ------------------------------------------------------------------ */

function Stat({ to, suffix = "", label }) {
  return (
    <div>
      <dt className="font-display text-3xl font-semibold text-ink">
        <Counter to={to} suffix={suffix} />
      </dt>
      <dd className="mt-1 text-sm leading-snug text-slate">{label}</dd>
    </div>
  );
}

function Counter({ to, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (v) => setVal(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to]);

  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}

const tones = {
  signal: "bg-signal-soft text-signal",
  brand: "bg-brand-light text-brand",
  ink: "bg-fsurface text-ink",
};

function FloatCard({ icon: Icon, title, text, tone, delay = 0, className = "" }) {
  return (
    <motion.div
      className={`absolute ${className}`}
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, duration: 0.7, ease }}
    >
      <motion.div
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 4.5 + delay, repeat: Infinity, ease: "easeInOut" }}
        className="flex items-center gap-3 whitespace-nowrap rounded-xl border border-line bg-paper/90 px-3 py-2.5 shadow-[0_18px_40px_-20px_rgba(11,14,20,0.35)] backdrop-blur"
      >
        <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${tones[tone]}`}>
          <Icon size={18} />
        </span>
        <span className="leading-tight">
          <span className="block text-[13px] font-semibold text-ink">{title}</span>
          <span className="mt-0.5 hidden text-xs text-slate sm:block">{text}</span>
        </span>
      </motion.div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */

const nodes = [
  { x: 200, y: 60, r: 9, color: "#FF6A1A", pulse: true },
  { x: 70, y: 150, r: 7, color: "#1657FF" },
  { x: 330, y: 150, r: 7, color: "#1657FF" },
  { x: 140, y: 250, r: 6, color: "#0B0E14" },
  { x: 260, y: 250, r: 6, color: "#0B0E14" },
  { x: 200, y: 340, r: 9, color: "#FF6A1A", pulse: true },
];

const edges = [
  [0, 1],
  [0, 2],
  [1, 3],
  [2, 4],
  [3, 5],
  [4, 5],
  [1, 4],
  [2, 3],
];

const center = { transformBox: "fill-box", transformOrigin: "center" };

function ConnectionGraphic() {
  return (
    <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <motion.circle
        cx="200"
        cy="200"
        r="170"
        fill="none"
        stroke="#0B0E14"
        strokeOpacity="0.1"
        strokeDasharray="2 8"
        strokeLinecap="round"
        style={center}
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      />

      {edges.map(([a, b], i) => (
        <motion.line
          key={i}
          x1={nodes[a].x}
          y1={nodes[a].y}
          x2={nodes[b].x}
          y2={nodes[b].y}
          stroke="#0B0E14"
          strokeOpacity="0.14"
          strokeWidth="1.5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, delay: 0.3 + i * 0.1, ease: "easeInOut" }}
        />
      ))}

      {edges.map(([a, b], i) => (
        <motion.circle
          key={`p${i}`}
          r="3"
          fill="#FF6A1A"
          initial={{ opacity: 0 }}
          animate={{
            cx: [nodes[a].x, nodes[b].x],
            cy: [nodes[a].y, nodes[b].y],
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: 2.4,
            delay: 1.6 + i * 0.45,
            repeat: Infinity,
            repeatDelay: 2.2,
            ease: "easeInOut",
          }}
        />
      ))}

      {nodes.map((n, i) => (
        <g key={i}>
          {n.pulse && (
            <motion.circle
              cx={n.x}
              cy={n.y}
              r={n.r}
              fill="none"
              stroke={n.color}
              strokeWidth="1.5"
              style={center}
              animate={{ scale: [1, 2.6], opacity: [0.5, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut", delay: 1.2 + i * 0.3 }}
            />
          )}
          <motion.circle
            cx={n.x}
            cy={n.y}
            r={n.r}
            fill={n.color}
            style={center}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.3 + i * 0.12 }}
          />
        </g>
      ))}
    </svg>
  );
}