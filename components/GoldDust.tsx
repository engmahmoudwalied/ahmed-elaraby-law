"use client";

import { useEffect, useRef } from "react";

/**
 * ذرات ذهبية بتطلع لفوق ببطء وبتلمع — طبقة خفيفة فوق الخلفية.
 * بتقف لوحدها لما التاب يتقفل، ومش بتشتغل لو الجهاز مفعّل "تقليل الحركة".
 */
export function GoldDust() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    type P = { x: number; y: number; r: number; vy: number; drift: number; phase: number; tw: number };
    let parts: P[] = [];

    const spawn = (anyY: boolean): P => ({
      x: Math.random() * w,
      y: anyY ? Math.random() * h : h + 10,
      r: 0.6 + Math.random() * 1.8,
      vy: 0.12 + Math.random() * 0.35,
      drift: 0.3 + Math.random() * 0.8,
      phase: Math.random() * Math.PI * 2,
      tw: 0.6 + Math.random() * 1.6,
    });

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = w < 640 ? 34 : 70;
      parts = Array.from({ length: count }, () => spawn(true));
    };
    resize();
    window.addEventListener("resize", resize);

    let raf = 0;
    let t = 0;
    const tick = () => {
      t += 0.016;
      ctx.clearRect(0, 0, w, h);
      for (const p of parts) {
        p.y -= p.vy;
        p.x += Math.sin(t * 0.6 + p.phase) * 0.15 * p.drift;
        if (p.y < -10) Object.assign(p, spawn(false));
        const a = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(t * p.tw + p.phase));
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
        g.addColorStop(0, `rgba(245, 222, 170, ${a})`);
        g.addColorStop(0.35, `rgba(220, 187, 120, ${a * 0.45})`);
        g.addColorStop(1, "rgba(200, 161, 96, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };

    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) raf = requestAnimationFrame(tick);
    };
    document.addEventListener("visibilitychange", onVis);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={ref} className="pointer-events-none fixed inset-0 z-[1] opacity-70" aria-hidden="true" />;
}
