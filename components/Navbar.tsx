"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { nav, site, waLink } from "@/lib/site";
import { Icon, WhatsAppIcon } from "./Icon";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-night-950/85 py-2 shadow-lg shadow-black/20 backdrop-blur-md" : "bg-transparent py-4"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5">
        <a href="#top" className="flex items-center gap-3 text-white">
          <span className="grid size-10 place-items-center rounded-xl border border-gold-500/40 bg-night-800 text-gold-400">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" className="size-6 animate-sway" aria-hidden="true">
              <path d="M12 3v18M7 21h10M4 7c5-2 11-2 16 0M6 7l-3 7c1.5 1.5 4.5 1.5 6 0zM18 7l-3 7c1.5 1.5 4.5 1.5 6 0z" />
            </svg>
          </span>
          <span className="leading-tight">
            <span className="block font-display text-lg font-black">{site.shortName}</span>
            <span className="block text-xs text-gold-300/80">محامٍ ومستشار قانوني</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group relative px-4 py-2 text-[15px] text-white/85 transition hover:text-white"
            >
              {l.label}
              <span className="absolute inset-x-4 -bottom-0.5 h-px origin-center scale-x-0 bg-gold-400 transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={waLink()}
            target="_blank"
            rel="noopener"
            className="hidden items-center gap-2 rounded-full bg-gold-500 px-5 py-2.5 text-sm font-bold text-night-950 transition hover:-translate-y-0.5 hover:bg-gold-400 hover:shadow-lg hover:shadow-gold-500/30 sm:inline-flex"
          >
            <WhatsAppIcon />
            احجز استشارة
          </a>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="القائمة"
            aria-expanded={open}
            className="grid size-11 place-items-center rounded-xl text-white hover:bg-white/10 lg:hidden"
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden bg-night-950/95 backdrop-blur-md lg:hidden"
          >
            <div className="flex flex-col px-5 py-3">
              {nav.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-white/10 py-3.5 text-white/90 last:border-0"
                >
                  {l.label}
                </a>
              ))}
              <a
                href={waLink()}
                target="_blank"
                rel="noopener"
                className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 py-3 font-bold text-night-950"
              >
                <WhatsAppIcon /> احجز استشارة
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
