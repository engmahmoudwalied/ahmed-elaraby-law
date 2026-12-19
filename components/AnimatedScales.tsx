"use client";

import { motion, useReducedMotion } from "framer-motion";

/** ميزان العدالة الذهبي المتحرك: الذراع بيتمرجح والكفتين بيفضلوا معلقين بشكل طبيعي */
export function AnimatedScales({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  const sway = reduce
    ? {}
    : { rotate: [-7, 7, -7], transition: { duration: 5, repeat: Infinity, ease: "easeInOut" as const } };
  const counter = reduce
    ? {}
    : { rotate: [7, -7, 7], transition: { duration: 5, repeat: Infinity, ease: "easeInOut" as const } };

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: -40, scale: 0.6 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 120, damping: 12, delay: 0.9 }}
      className={className || "relative"}
      aria-hidden="true"
    >
      {/* هالة ذهبية بتنبض */}
      <motion.span
        className="absolute inset-0 rounded-full bg-gold-500/25 blur-2xl"
        animate={reduce ? {} : { opacity: [0.4, 0.9, 0.4], scale: [0.9, 1.08, 0.9] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="relative grid aspect-square place-items-center rounded-full border border-gold-500/50 bg-night-950/90 shadow-2xl shadow-black/60 ring-8 ring-night-950/60 backdrop-blur">
        {/* دايرة بتلف ببطء */}
        <motion.svg
          viewBox="0 0 200 200"
          className="absolute inset-2"
          animate={reduce ? {} : { rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        >
          <circle cx="100" cy="100" r="94" fill="none" stroke="#c8a160" strokeOpacity=".35" strokeWidth="1" strokeDasharray="2 7" />
        </motion.svg>

        <svg viewBox="0 0 200 200" className="relative w-[78%]">
          <defs>
            <linearGradient id="sc-gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#a9823f" />
              <stop offset=".45" stopColor="#f7e6bd" />
              <stop offset="1" stopColor="#9c7535" />
            </linearGradient>
          </defs>

          {/* العمود والقاعدة */}
          <rect x="96" y="46" width="8" height="118" rx="3" fill="url(#sc-gold)" />
          <path d="M70 176 Q100 152 130 176 Z" fill="url(#sc-gold)" />
          <rect x="62" y="174" width="76" height="10" rx="4" fill="url(#sc-gold)" />

          {/* الذراع + الكفتين */}
          <motion.g animate={sway} style={{ transformBox: "view-box", originX: "100px", originY: "48px" }}>
            <path d="M30 58 Q100 42 170 58" stroke="url(#sc-gold)" strokeWidth="5" fill="none" strokeLinecap="round" />
            <circle cx="32" cy="58" r="3.5" fill="#f0d79b" />
            <circle cx="168" cy="58" r="3.5" fill="#f0d79b" />

            <motion.g animate={counter} style={{ transformBox: "view-box", originX: "32px", originY: "58px" }}>
              <path d="M32 58 L12 112 M32 58 L52 112" stroke="#e3c27f" strokeWidth="1.5" />
              <path d="M6 112 Q32 136 58 112 Z" fill="url(#sc-gold)" />
            </motion.g>
            <motion.g animate={counter} style={{ transformBox: "view-box", originX: "168px", originY: "58px" }}>
              <path d="M168 58 L148 112 M168 58 L188 112" stroke="#e3c27f" strokeWidth="1.5" />
              <path d="M142 112 Q168 136 194 112 Z" fill="url(#sc-gold)" />
            </motion.g>
          </motion.g>

          <circle cx="100" cy="44" r="8" fill="url(#sc-gold)" />
          <circle cx="97.5" cy="41.5" r="2.5" fill="#fff6dc" opacity=".8" />
        </svg>
      </div>
    </motion.div>
  );
}
