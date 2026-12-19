"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { site, telLink, waLink } from "@/lib/site";
import { Icon, WhatsAppIcon } from "./Icon";
import { AnimatedScales } from "./AnimatedScales";

export function Hero() {
  const reduce = useReducedMotion();
  const item = (i: number) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section id="top" className="relative overflow-hidden bg-night-900 pt-28 text-white lg:pt-32">
      {/* خلفية */}
      <div className="bg-grain absolute inset-0" />
      <div className="orb orb-a absolute -top-60 left-[10%] size-[760px]" />
      <div className="orb orb-b absolute -bottom-60 -right-40 size-[620px]" />
      <div className="orb orb-c absolute left-[40%] top-1/3 size-[420px]" />
      <div className="rays absolute -top-1/2 left-1/2 size-[1600px] -translate-x-1/2" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 lg:grid-cols-[1.05fr_1fr]">
        <div className="pb-12 text-center lg:pb-24 lg:text-right">
          <motion.span
            {...item(0)}
            className="inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-white/5 px-4 py-1.5 text-sm text-gold-300"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping-slow rounded-full bg-gold-400 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-gold-400" />
            </span>
            {site.role}
          </motion.span>

          <motion.h1 {...item(1)} className="mt-6 text-5xl font-black leading-[1.15] sm:text-6xl lg:text-7xl">
            المستشار
            <br />
            <span className="text-gold-glow">أحمد العربي</span>
          </motion.h1>

          <motion.p {...item(2)} className="mt-4 font-display text-xl font-bold text-gold-300 sm:text-2xl">
            {site.degree}
          </motion.p>

          <motion.p {...item(3)} className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/75 lg:mx-0">
            استشارات قانونية ومرافعات أمام المحاكم الجنائية والمدنية ومحاكم الأسرة، ومجلس الدولة والقضاء
            العسكري، إلى جانب صياغة العقود وتأسيس الشركات — بدراسة دقيقة لكل قضية ومتابعة حتى صدور الحكم.
          </motion.p>

          <motion.div {...item(4)} className="mx-auto mt-9 grid max-w-md grid-cols-2 gap-3 lg:mx-0 lg:flex lg:max-w-none">
            <a
              href={waLink()}
              target="_blank"
              rel="noopener"
              className="group inline-flex min-h-13 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-gold-500 px-3 text-sm font-bold sm:px-7 sm:text-base text-night-950 shadow-xl shadow-gold-500/20 transition hover:-translate-y-0.5 hover:bg-gold-400"
            >
              <WhatsAppIcon />
              كلمني على واتساب
            </a>
            <a
              href={telLink}
              className="inline-flex min-h-13 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/25 px-3 text-sm font-bold sm:px-7 sm:text-base transition hover:border-gold-400 hover:bg-white/5"
            >
              <Icon name="phone" className="size-5" />
              <span dir="ltr">{site.phoneDisplay}</span>
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mb-12 mt-10 w-full max-w-[440px] lg:mb-20 lg:mt-0"
        >
          {/* إطار ذهبي خلف الصورة */}
          <div className="absolute -inset-3 translate-x-4 translate-y-4 rounded-[2.2rem] border border-gold-500/40" />
          <div className="absolute -inset-10 rounded-full bg-gold-500/15 blur-3xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-gold-500/30 shadow-2xl shadow-black/60">
            <Image
              src="/ahmed.jpg"
              alt="المستشار أحمد العربي في مكتبه"
              width={1080}
              height={1350}
              priority
              className="h-auto w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-night-950/90 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <p className="font-display text-2xl font-black">أحمد العربي</p>
              <p className="text-sm text-gold-300">محامٍ ومستشار قانوني</p>
            </div>
          </div>

          {/* الميزان المتحرك */}
          <AnimatedScales className="absolute -left-3 -top-12 z-10 w-28 sm:-left-14 sm:-top-14 sm:w-44" />

          {/* بادجات طايرة */}
          <div className="animate-float absolute -right-2 top-16 sm:top-10 flex items-center gap-3 rounded-2xl border border-white/10 bg-night-800/90 px-4 py-3 shadow-xl backdrop-blur sm:-right-10">
            <span className="grid size-10 place-items-center rounded-xl bg-gold-500/15 text-gold-400">
              <Icon name="grad" className="size-5" />
            </span>
            <span className="text-sm leading-tight">
              <b className="block">ماجستير</b>
              <span className="text-white/60">القانون الخاص</span>
            </span>
          </div>
          <div className="animate-float absolute -left-2 bottom-24 flex items-center gap-3 rounded-2xl border border-white/10 bg-night-800/90 px-4 py-3 shadow-xl backdrop-blur [animation-delay:-3.5s] sm:-left-10">
            <span className="grid size-10 place-items-center rounded-xl bg-gold-500/15 text-gold-400">
              <ScalesIcon />
            </span>
            <span className="text-sm leading-tight">
              <b className="block">كل فروع القانون</b>
              <span className="text-white/60">استشارات وقضايا</span>
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ScalesIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" className="size-5 animate-sway" aria-hidden="true">
      <path d="M12 3v18M7 21h10M4 7c5-2 11-2 16 0M6 7l-3 7c1.5 1.5 4.5 1.5 6 0zM18 7l-3 7c1.5 1.5 4.5 1.5 6 0z" />
    </svg>
  );
}
