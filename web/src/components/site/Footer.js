"use client";

import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";
import { ArrowUp, ArrowUpRight, Facebook, Mail, Phone, Twitter } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";

const ease = [0.22, 1, 0.36, 1];

const reveal = {
  hidden: { opacity: 0, y: 20 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, ease, delay: i * 0.08 } }),
};

const view = { once: true, margin: "-60px" };

const footerLinks = {
  Company: [
    { label: "About us", href: "#about" },
    { label: "Our work", href: "#work" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact us", href: "#contact" },
  ],
  Services: [
    { label: "SaaS products", href: "#services" },
    { label: "Websites", href: "#services" },
    { label: "Mobile apps", href: "#services" },
    { label: "Custom software", href: "#services" },
    { label: "Farse AI chatbot", href: "#farse-ai" },
  ],
  Support: [
    { label: "Login / Register", href: "/shop/start" },
    { label: "Terms & conditions", href: "/terms" },
    { label: "Privacy policy", href: "/privacy" },
    { label: "Data deletion", href: "/data-deletion" },
  ],
};

const contact = [
  { icon: Mail, value: "info@farseit.com", href: "mailto:info@farseit.com" },
  { icon: Phone, value: "01761402081", href: "tel:+8801761402081" },
];

const socials = [
  { icon: Facebook, label: "Facebook", href: "#" },
  { icon: Twitter, label: "Twitter", href: "#" },
];

function FooterLink({ href, children }) {
  const className =
    "group inline-flex items-center gap-1 text-sm text-slate transition-colors duration-200 hover:text-ink";
  const inner = (
    <>
      <span className="transition-transform duration-200 group-hover:translate-x-0.5">{children}</span>
      <ArrowUpRight
        size={12}
        className="-translate-x-1 text-signal opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
      />
    </>
  );
  return href.startsWith("#") ? (
    <a href={href} className={className}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={className}>
      {inner}
    </Link>
  );
}

export default function Footer() {
  return (
    <MotionConfig reducedMotion="user">
      <footer className="relative overflow-hidden border-t border-line bg-fsurface">
        {/* top accent hairline */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-signal/60 to-transparent"
        />

        <div className="container-x relative pt-16">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            {/* ---------------------------------------------- brand */}
            <motion.div
              variants={reveal}
              initial="hidden"
              whileInView="show"
              viewport={view}
              className="lg:col-span-5"
            >
              <a href="#home" className="inline-flex items-center">
                <BrandLogo className="h-14 w-auto" />
              </a>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate">
                FarseIT is a software company building SaaS products, websites, mobile apps and custom software for
                businesses, schools and growing teams.
              </p>

              <ul className="mt-6 space-y-3">
                {contact.map((c) => (
                  <li key={c.value}>
                    <a href={c.href} className="group inline-flex items-center gap-3 text-sm text-ink">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-paper text-brand transition-colors duration-200 group-hover:border-brand group-hover:bg-brand group-hover:text-paper">
                        <c.icon size={16} />
                      </span>
                      <span className="font-medium transition-colors group-hover:text-brand">{c.value}</span>
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex items-center gap-2.5">
                {socials.map((s) => (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-paper text-slate transition-colors duration-200 hover:border-brand hover:text-brand"
                  >
                    <s.icon size={17} />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* ---------------------------------------------- link columns */}
            <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7 lg:pl-10">
              {Object.entries(footerLinks).map(([title, links], col) => (
                <motion.div
                  key={title}
                  variants={reveal}
                  custom={col + 1}
                  initial="hidden"
                  whileInView="show"
                  viewport={view}
                >
                  <h4 className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-slate-light">
                    {title}
                  </h4>
                  <ul className="mt-5 space-y-3.5">
                    {links.map((l) => (
                      <li key={l.label}>
                        <FooterLink href={l.href}>{l.label}</FooterLink>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>

          {/* ---------------------------------------------- bottom bar */}
          <div className="mt-14 flex flex-col gap-4 border-t border-line py-6 text-xs text-slate sm:flex-row sm:items-center sm:justify-between">
            <span>© {new Date().getFullYear()} FarseIT. All rights reserved.</span>
            <span className="hidden text-slate-light md:inline">Built with Next.js, NestJS and PostgreSQL</span>
            <motion.a
              href="#home"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="group inline-flex w-fit items-center gap-2 rounded-full border border-line bg-paper py-1.5 pl-4 pr-1.5 font-medium text-ink transition-colors hover:border-brand"
            >
              Back to top
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-fsurface text-ink transition-colors duration-200 group-hover:bg-signal group-hover:text-paper">
                <ArrowUp size={13} />
              </span>
            </motion.a>
          </div>
        </div>

        {/* ---------------------------------------------- big faded wordmark */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease }}
          className="pointer-events-none select-none overflow-hidden"
        >
          <p className="bg-gradient-to-b from-ink/10 to-transparent bg-clip-text text-center font-display text-[18vw] font-bold leading-[0.8] tracking-tighter text-transparent translate-y-[14%]">
            FarseIT
          </p>
        </motion.div>
      </footer>
    </MotionConfig>
  );
}