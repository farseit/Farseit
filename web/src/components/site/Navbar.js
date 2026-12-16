"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  MotionConfig,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Farse AI", href: "#farse-ai" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

const ease = [0.22, 1, 0.36, 1];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [hovered, setHovered] = useState(null);

  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 12));

  // highlight the link of the section currently on screen
  useEffect(() => {
    const els = links.map((l) => document.getElementById(l.href.slice(1))).filter(Boolean);
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // close the mobile menu when the screen becomes large
  useEffect(() => {
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const highlighted = hovered ?? active;

  return (
    <MotionConfig reducedMotion="user">
      <header
        className={`sticky top-0 z-50 border-b transition-[background-color,box-shadow,border-color] duration-300 ${
          scrolled || open
            ? "border-line bg-paper/85 shadow-[0_10px_30px_-20px_rgba(11,14,20,0.3)] backdrop-blur-xl"
            : "border-transparent bg-paper/60 backdrop-blur-md"
        }`}
      >
        <div
          className={`container-x flex items-center justify-between transition-[height] duration-300 lg:grid lg:grid-cols-[1fr_auto_1fr] ${
            scrolled ? "h-[68px]" : "h-20"
          }`}
        >
          {/* ---------------------------------------------- logo */}
          <a href="#home" className="flex items-center gap-2 justify-self-start" onClick={() => setOpen(false)}>
            <BrandLogo className={`w-auto transition-all duration-300 ${scrolled ? "h-11" : "h-14"}`} />
          </a>

          {/* ---------------------------------------------- desktop nav (pill) */}
          <nav
            className="relative hidden items-center gap-1 rounded-full border border-line bg-paper/70 p-1 shadow-sm backdrop-blur lg:flex"
            onMouseLeave={() => setHovered(null)}
          >
            {links.map((link) => {
              const id = link.href.slice(1);
              const isHighlighted = highlighted === id;
              const isActive = active === id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onMouseEnter={() => setHovered(id)}
                  className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                    isHighlighted ? "text-ink" : "text-slate"
                  }`}
                >
                  {isHighlighted && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-fsurface ring-1 ring-line"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-dot"
                      className="absolute bottom-[3px] left-1/2 z-10 h-1 w-1 -translate-x-1/2 rounded-full bg-signal"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* ---------------------------------------------- desktop actions */}
          <div className="hidden items-center gap-1.5 justify-self-end lg:flex">
            <Link
              href="/shop/start?mode=login"
              className="rounded-full px-4 py-2 text-[13px] font-semibold text-ink transition-colors duration-200 hover:bg-fsurface"
            >
              Login
            </Link>
            <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/shop/start"
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-b from-[#FF7A33] to-signal py-1.5 pl-4 pr-1.5 text-[13px] font-semibold text-white shadow-[0_6px_16px_-6px_rgba(255,106,26,0.65),inset_0_1px_0_rgba(255,255,255,0.25)] ring-1 ring-signal/40 transition-shadow duration-300 hover:shadow-[0_10px_22px_-8px_rgba(255,106,26,0.8),inset_0_1px_0_rgba(255,255,255,0.3)]"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                />
                <span className="relative">Try Farse AI free</span>
                <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-white/20 transition-colors duration-300 group-hover:bg-white">
                  <ArrowRight
                    size={13}
                    className="transition-all duration-200 group-hover:translate-x-px group-hover:text-signal"
                  />
                </span>
              </Link>
            </motion.div>
          </div>

          {/* ---------------------------------------------- mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="relative flex h-11 w-11 items-center justify-center rounded-full border border-line bg-paper/80 text-ink transition-colors hover:border-brand lg:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? "close" : "menu"}
                initial={{ opacity: 0, rotate: -90, scale: 0.6 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 90, scale: 0.6 }}
                transition={{ duration: 0.18 }}
                className="absolute"
              >
                {open ? <X size={20} /> : <Menu size={20} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>

        {/* ---------------------------------------------- scroll progress */}
        <motion.div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-[-1px] h-[2px] origin-left bg-gradient-to-r from-signal via-signal to-brand"
          style={{ scaleX: progress }}
        />

        {/* ---------------------------------------------- mobile menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease }}
              className="overflow-hidden border-t border-line lg:hidden"
            >
              <nav className="container-x flex flex-col gap-1 py-5">
                {links.map((link, i) => {
                  const isActive = active === link.href.slice(1);
                  return (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      initial={{ opacity: 0, x: -14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.35, ease, delay: 0.05 + i * 0.05 }}
                      className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-base font-medium transition-colors ${
                        isActive ? "bg-brand-light text-brand" : "text-ink hover:bg-fsurface"
                      }`}
                    >
                      {link.label}
                      {isActive && <span className="h-1.5 w-1.5 rounded-full bg-signal" />}
                    </motion.a>
                  );
                })}

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease, delay: 0.4 }}
                  className="mt-4 grid grid-cols-2 gap-3"
                >
                  <Link href="/shop/start?mode=login" onClick={() => setOpen(false)} className="f-btn-secondary">
                    Login
                  </Link>
                  <Link href="/shop/start" onClick={() => setOpen(false)} className="f-btn-accent">
                    Try free
                  </Link>
                </motion.div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </MotionConfig>
  );
}