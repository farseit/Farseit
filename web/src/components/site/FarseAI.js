"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  MotionConfig,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowRight,
  Bell,
  Bot,
  Check,
  CreditCard,
  Inbox,
  KeyRound,
  Link2,
  MessageCircle,
  PackagePlus,
  Send,
  ShoppingCart,
  Store,
  UserPlus,
} from "lucide-react";

const ease = [0.22, 1, 0.36, 1];

const reveal = {
  hidden: { opacity: 0, y: 26 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.7, ease, delay: i * 0.09 } }),
};

const view = { once: true, margin: "-80px" };

const features = [
  {
    icon: MessageCircle,
    title: "Replies on Messenger 24/7",
    desc: "The AI answers product questions, prices and delivery in Bangla or English, in your shop's own tone.",
  },
  {
    icon: ShoppingCart,
    title: "Takes orders in the chat",
    desc: "Collects name, phone and address, calculates delivery, and drops a ready order into your dashboard.",
  },
  {
    icon: Inbox,
    title: "Your inbox, your control",
    desc: "Step in any time. When you reply yourself, the bot pauses so customers never get double answers.",
  },
  {
    icon: Store,
    title: "Product catalog & landing pages",
    desc: "Add products with photos and options. Every product gets a shareable order page you can post on Facebook.",
  },
  {
    icon: KeyRound,
    title: "Bring your own AI key",
    desc: "Connect your own Gemini key so the AI cost stays in your account, with live health checks.",
  },
  {
    icon: CreditCard,
    title: "Simple monthly plans",
    desc: "Start with a free 7-day trial. Pay by bKash or Nagad and your plan is activated after approval.",
  },
];

const steps = [
  { icon: UserPlus, title: "Create an account", desc: "Sign up free in a minute." },
  { icon: Link2, title: "Connect your Page", desc: "Log in with Facebook and pick your Page." },
  { icon: PackagePlus, title: "Add your products", desc: "Prices, photos, sizes and stock." },
  { icon: Bot, title: "AI takes orders", desc: "It chats with customers while you work." },
];

const plans = [
  {
    name: "Trial",
    price: "Free",
    note: "7 days",
    points: ["150 AI replies", "1 Facebook Page", "30 products", "Inbox and order dashboard"],
    cta: "Start free trial",
  },
  {
    name: "Pro",
    price: "৳999",
    note: "per month",
    points: ["5,000 AI replies", "1 Facebook Page", "1,000 products", "Inbox and order dashboard"],
    cta: "Get Pro",
    featured: true,
  },
];

const script = [
  { from: "user", text: "ভাইয়া, নেভি ব্লু পাঞ্জাবিটার দাম কত?" },
  { from: "bot", text: "আসসালামু আলাইকুম! নেভি ব্লু পাঞ্জাবির দাম ৳1,490। সাইজ M, L, XL আছে। ছবি দেখাবো?" },
  { from: "user", text: "হ্যাঁ দেখান। L সাইজ একটা নিব।" },
  { from: "bot", text: "অর্ডার করতে নাম, ফোন নম্বর আর ঠিকানা দিন। ডেলিভারি চার্জ ৳60।" },
  { from: "user", text: "রাহিম, 01XXXXXXXXX, মিরপুর, ঢাকা" },
  { from: "order" },
];

export default function FarseAI() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="farse-ai" className="section-pad relative overflow-hidden border-y border-line bg-fsurface">
        <div className="absolute inset-0 bg-grid-pattern bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_70%_50%_at_50%_0%,black,transparent)]" />

        <div className="container-x relative">
          {/* ================================================ hero */}
          <div className="grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-10">
            <div className="lg:col-span-6">
              <motion.span
                variants={reveal}
                initial="hidden"
                whileInView="show"
                viewport={view}
                className="eyebrow inline-flex items-center gap-2"
              >
                <span className="h-px w-8 bg-brand" />
                Our product
              </motion.span>

              <motion.h2
                variants={reveal}
                custom={1}
                initial="hidden"
                whileInView="show"
                viewport={view}
                className="mt-5 font-display text-3xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-4xl lg:text-[3rem]"
              >
                <span className="text-signal">Farse AI</span> — an automatic sales assistant for your Facebook Page
              </motion.h2>

              <motion.p
                variants={reveal}
                custom={2}
                initial="hidden"
                whileInView="show"
                viewport={view}
                className="mt-5 max-w-xl leading-relaxed text-slate"
              >
                Create an account, connect your Page, add your products, and let the AI chat with customers and take
                orders while you focus on your business. No website needed.
              </motion.p>

              <motion.div
                variants={reveal}
                custom={3}
                initial="hidden"
                whileInView="show"
                viewport={view}
                className="mt-8 flex flex-wrap gap-4"
              >
                <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                  <Link
                    href="/shop/start"
                    className="f-btn-accent group shadow-[0_12px_28px_-12px_rgba(255,106,26,0.7)]"
                  >
                    Create free account
                    <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </motion.div>
                <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                  <Link href="/shop/start?mode=login" className="f-btn-secondary">
                    Login to dashboard
                  </Link>
                </motion.div>
              </motion.div>

              <motion.ul
                variants={reveal}
                custom={4}
                initial="hidden"
                whileInView="show"
                viewport={view}
                className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate"
              >
                {["7-day free trial", "Bangla and English replies", "No website needed"].map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-signal-soft text-signal">
                      <Check size={12} strokeWidth={3} />
                    </span>
                    {t}
                  </li>
                ))}
              </motion.ul>
            </div>

            <div className="lg:col-span-6">
              <ChatDemo />
            </div>
          </div>

          {/* ================================================ features */}
          <div className="mt-24 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => (
              <FeatureCard key={f.title} f={f} i={i} />
            ))}
          </div>

          {/* ================================================ steps */}
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="show"
            viewport={view}
            className="mt-16 rounded-2xl border border-line bg-paper p-6 md:p-10"
          >
            <span className="eyebrow">Get started</span>
            <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              Live in four simple steps
            </h3>

            <ol className="relative mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              <div aria-hidden="true" className="absolute left-0 right-0 top-6 hidden h-px bg-line lg:block" />
              <motion.div
                aria-hidden="true"
                className="absolute left-0 right-0 top-6 hidden h-px origin-left bg-gradient-to-r from-signal via-signal/50 to-brand lg:block"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={view}
                transition={{ duration: 1.5, ease, delay: 0.2 }}
              />
              {steps.map((s, i) => (
                <motion.li
                  key={s.title}
                  variants={reveal}
                  custom={i + 1}
                  initial="hidden"
                  whileInView="show"
                  viewport={view}
                  className="relative"
                >
                  <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-line bg-paper text-brand shadow-[0_0_0_6px_#FFFFFF]">
                    <s.icon size={20} />
                  </span>
                  <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-light">
                    Step 0{i + 1}
                  </p>
                  <h4 className="mt-1 font-display text-base font-semibold text-ink">{s.title}</h4>
                  <p className="mt-1.5 max-w-[16rem] text-sm leading-relaxed text-slate">{s.desc}</p>
                </motion.li>
              ))}
            </ol>
          </motion.div>

          {/* ================================================ pricing */}
          <div className="mt-24">
            <motion.div
              variants={reveal}
              initial="hidden"
              whileInView="show"
              viewport={view}
              className="mx-auto max-w-xl text-center"
            >
              <span className="eyebrow">Pricing</span>
              <h3 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                Simple pricing, no surprises
              </h3>
              <p className="mt-3 text-slate">
                Start free for 7 days. Pay monthly by bKash or Nagad, and your plan is activated after approval.
              </p>
            </motion.div>

            <div className="mx-auto mt-12 grid max-w-3xl gap-6 sm:grid-cols-2">
              {plans.map((p, i) => (
                <PlanCard key={p.name} p={p} i={i} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

/* ================================================================== */
/* Chat demo                                                          */
/* ================================================================== */

function ChatDemo() {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: "-80px" });
  const reduce = useReducedMotion();
  const [count, setCount] = useState(0);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    if (reduce) {
      setCount(script.length);
      return;
    }
    if (!inView) return;

    let cancelled = false;
    const timers = [];
    const wait = (ms) => new Promise((r) => timers.push(setTimeout(r, ms)));

    (async () => {
      while (!cancelled) {
        setCount(0);
        setTyping(false);
        await wait(800);
        for (let i = 0; i < script.length; i++) {
          if (cancelled) return;
          const m = script[i];
          if (m.from !== "user") {
            setTyping(true);
            await wait(m.from === "bot" ? 1300 : 700);
            if (cancelled) return;
            setTyping(false);
          }
          setCount(i + 1);
          await wait(m.from === "user" ? 1200 : 1600);
        }
        await wait(4200);
      }
    })();

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, [inView, reduce]);

  const shown = script.slice(0, count);
  const done = count === script.length;

  return (
    <motion.div
      ref={ref}
      variants={reveal}
      custom={2}
      initial="hidden"
      whileInView="show"
      viewport={view}
      className="relative mx-auto w-full max-w-sm"
    >
      {/* glow */}
      <motion.div
        aria-hidden="true"
        className="absolute -inset-10 -z-10 rounded-full bg-gradient-to-tr from-brand/15 via-transparent to-signal/20 blur-3xl"
        animate={{ scale: [1, 1.08, 1], rotate: [0, 8, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* phone */}
      <div className="overflow-hidden rounded-[2rem] border border-line bg-paper shadow-[0_40px_80px_-40px_rgba(11,14,20,0.35)]">
        {/* header */}
        <div className="flex items-center gap-3 border-b border-line px-4 py-3.5">
          <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-signal to-[#FF9A5C] text-white">
            <Store size={18} />
            <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-paper bg-emerald-500" />
          </span>
          <div className="leading-tight">
            <p className="text-sm font-semibold text-ink">Your Shop</p>
            <p className="text-xs text-slate-light">Active now</p>
          </div>
          <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-brand-light px-2.5 py-1 text-[11px] font-semibold text-brand">
            <motion.span
              className="h-1.5 w-1.5 rounded-full bg-brand"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.4, repeat: Infinity }}
            />
            AI replying
          </span>
        </div>

        {/* messages */}
        <div className="flex h-[370px] flex-col justify-end gap-2.5 overflow-hidden bg-fsurface/60 px-4 py-4 [mask-image:linear-gradient(to_bottom,transparent,black_14%)]">
          {shown.map((m, i) => (
            <Bubble key={i} m={m} />
          ))}
          <AnimatePresence>
            {typing && (
              <motion.div
                key="typing"
                layout="position"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, transition: { duration: 0.15 } }}
                className="flex justify-end"
              >
                <span className="flex items-center gap-1 rounded-2xl rounded-br-md bg-brand/90 px-3.5 py-3">
                  {[0, 1, 2].map((d) => (
                    <motion.span
                      key={d}
                      className="h-1.5 w-1.5 rounded-full bg-white"
                      animate={{ y: [0, -4, 0], opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 0.9, repeat: Infinity, delay: d * 0.15 }}
                    />
                  ))}
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* input bar */}
        <div className="flex items-center gap-3 border-t border-line px-4 py-3">
          <span className="flex-1 rounded-full bg-fsurface px-4 py-2 text-xs text-slate-light">Aa</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-light text-brand">
            <Send size={15} />
          </span>
        </div>
      </div>

      {/* order notification */}
      <AnimatePresence>
        {done && (
          <motion.div
            key="notif"
            initial={{ opacity: 0, y: -12, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, transition: { duration: 0.2 } }}
            transition={{ type: "spring", stiffness: 300, damping: 22, delay: 0.3 }}
            className="absolute -right-2 top-16 flex items-center gap-3 rounded-xl border border-line bg-paper px-3.5 py-3 shadow-[0_18px_40px_-20px_rgba(11,14,20,0.4)] sm:-right-8"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-signal-soft text-signal">
              <Bell size={17} />
            </span>
            <span className="leading-tight">
              <span className="block text-[13px] font-semibold text-ink">New order</span>
              <span className="text-xs text-slate">#128 · ৳1,550</span>
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <p className="mt-4 text-center text-xs text-slate-light">Sample conversation</p>
    </motion.div>
  );
}

function Bubble({ m }) {
  if (m.from === "order") {
    return (
      <motion.div
        layout="position"
        initial={{ opacity: 0, y: 12, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease }}
        className="ml-auto w-[88%] rounded-2xl rounded-br-md border border-line bg-paper p-3.5 shadow-sm"
      >
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
            <Check size={14} strokeWidth={3} />
          </span>
          <span className="text-[13px] font-semibold text-ink">Order #128 confirmed</span>
        </div>
        <div className="mt-2.5 space-y-1 border-t border-line pt-2.5 text-xs text-slate">
          <div className="flex justify-between">
            <span>Navy Punjabi · L × 1</span>
            <span>৳1,490</span>
          </div>
          <div className="flex justify-between">
            <span>Delivery</span>
            <span>৳60</span>
          </div>
          <div className="flex justify-between pt-1 text-[13px] font-semibold text-ink">
            <span>Total</span>
            <span>৳1,550</span>
          </div>
        </div>
      </motion.div>
    );
  }

  const isBot = m.from === "bot";
  return (
    <motion.div
      layout="position"
      initial={{ opacity: 0, y: 12, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, ease }}
      className={`flex ${isBot ? "justify-end" : "justify-start"}`}
    >
      <span
        className={`max-w-[82%] px-3.5 py-2.5 text-[13px] leading-snug shadow-sm ${
          isBot
            ? "rounded-2xl rounded-br-md bg-brand text-white"
            : "rounded-2xl rounded-bl-md border border-line bg-paper text-ink"
        }`}
      >
        {m.text}
      </span>
    </motion.div>
  );
}

/* ================================================================== */
/* Feature card with mouse spotlight                                  */
/* ================================================================== */

function FeatureCard({ f, i }) {
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const spotlight = useMotionTemplate`radial-gradient(320px circle at ${x}px ${y}px, rgba(255,106,26,0.09), transparent 70%)`;

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
  };

  return (
    <motion.div
      variants={reveal}
      custom={i % 3}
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
        className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-signal transition-transform duration-500 group-hover:scale-x-100"
      />
      <span className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-signal-soft text-signal transition-all duration-300 group-hover:rotate-[-6deg] group-hover:scale-110 group-hover:bg-signal group-hover:text-paper">
        <f.icon size={22} />
      </span>
      <h3 className="relative mt-5 font-display text-lg font-semibold text-ink">{f.title}</h3>
      <p className="relative mt-2.5 text-sm leading-relaxed text-slate">{f.desc}</p>
    </motion.div>
  );
}

/* ================================================================== */
/* Pricing card (Pro has a rotating light border)                     */
/* ================================================================== */

function PlanCard({ p, i }) {
  const body = (
    <div className={`relative flex h-full flex-col bg-paper p-7 ${p.featured ? "rounded-[calc(1rem-1.5px)]" : "rounded-2xl"}`}>
      <div className="flex items-center justify-between">
        <span className="font-display text-lg font-semibold text-ink">{p.name}</span>
        {p.featured && (
          <span className="rounded-full bg-brand-light px-2.5 py-0.5 text-xs font-semibold text-brand">Popular</span>
        )}
      </div>

      <div className="mt-5 flex items-end gap-2">
        <span className="font-display text-4xl font-semibold text-ink">{p.price}</span>
        <span className="pb-1.5 text-sm text-slate">{p.note}</span>
      </div>

      <ul className="mt-6 flex-1 space-y-3">
        {p.points.map((t, k) => (
          <motion.li
            key={t}
            className="flex items-center gap-3 text-sm text-ink"
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={view}
            transition={{ duration: 0.5, ease, delay: 0.25 + k * 0.08 }}
          >
            <span
              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                p.featured ? "bg-brand-light text-brand" : "bg-fsurface text-slate"
              }`}
            >
              <Check size={12} strokeWidth={3} />
            </span>
            {t}
          </motion.li>
        ))}
      </ul>

      <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} className="mt-8">
        <Link href="/shop/start" className={`${p.featured ? "f-btn-accent" : "f-btn-secondary"} w-full`}>
          {p.cta}
        </Link>
      </motion.div>
    </div>
  );

  return (
    <motion.div
      variants={reveal}
      custom={i}
      initial="hidden"
      whileInView="show"
      viewport={view}
      whileHover={{ y: -5 }}
      className="h-full"
    >
      {p.featured ? (
        <div className="relative h-full overflow-hidden rounded-2xl p-[1.5px] shadow-[0_28px_60px_-28px_rgba(22,87,255,0.45)]">
          <motion.div
            aria-hidden="true"
            className="absolute -inset-full"
            style={{
              background: "conic-gradient(from 0deg, transparent 0 55%, #FF6A1A 72%, #1657FF 88%, transparent 100%)",
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
          />
          {body}
        </div>
      ) : (
        <div className="h-full overflow-hidden rounded-2xl border border-line">{body}</div>
      )}
    </motion.div>
  );
}