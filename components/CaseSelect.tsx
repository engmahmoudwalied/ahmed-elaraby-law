"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Icon } from "./Icon";

type Option = { value: string; icon: string };

type Props = {
  options: Option[];
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
};

/** قائمة اختيار بتصميم الموقع بدل الـ select العادي */
export function CaseSelect({ options, value, onChange, placeholder = "اختر نوع القضية" }: Props) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const id = useId();
  const selected = options.find((o) => o.value === value);

  // اقفل لما تدوس برا
  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);

  // خلي العنصر النشط ظاهر
  useEffect(() => {
    if (!open) return;
    list.current?.querySelector<HTMLElement>(`[data-i="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active, open]);

  const openList = () => {
    setActive(Math.max(0, options.findIndex((o) => o.value === value)));
    setOpen(true);
  };

  const pick = (i: number) => {
    onChange(options[i].value);
    setOpen(false);
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (!open && ["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
      e.preventDefault();
      openList();
      return;
    }
    if (!open) return;
    if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => (a + 1) % options.length); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => (a - 1 + options.length) % options.length); }
    else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(active); }
    else if (e.key === "Escape" || e.key === "Tab") setOpen(false);
  };

  return (
    <div ref={root} className="relative">
      <button
        type="button"
        id={id}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKey}
        className={`flex min-h-12 w-full items-center gap-3 rounded-xl border bg-night-900 px-4 py-3 text-start text-[16px] transition ${
          open ? "border-gold-500 ring-4 ring-gold-500/15" : "border-white/10 hover:border-gold-500/50"
        }`}
      >
        {selected ? (
          <>
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-gold-500/15 text-gold-400">
              <Icon name={selected.icon} className="size-[18px]" />
            </span>
            <span className="flex-1 font-medium text-ink">{selected.value}</span>
          </>
        ) : (
          <span className="flex-1 text-muted/70">{placeholder}</span>
        )}
        <motion.span animate={{ rotate: open ? 180 : 0 }} className="text-gold-400">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="size-5" aria-hidden="true">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </motion.span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            ref={list}
            id={`${id}-list`}
            role="listbox"
            aria-labelledby={id}
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute inset-x-0 top-full z-30 mt-2 max-h-72 origin-top overflow-y-auto overscroll-contain rounded-2xl border border-gold-500/25 bg-night-950/95 p-1.5 shadow-2xl shadow-black/70 backdrop-blur-md"
          >
            {options.map((o, i) => {
              const isSel = o.value === value;
              const isAct = i === active;
              return (
                <li
                  key={o.value}
                  data-i={i}
                  role="option"
                  aria-selected={isSel}
                  onPointerEnter={() => setActive(i)}
                  onClick={() => pick(i)}
                  className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-xl px-3 py-2 transition-colors ${
                    isAct ? "bg-gold-500/12 text-white" : "text-white/80"
                  }`}
                >
                  <span
                    className={`grid size-8 shrink-0 place-items-center rounded-lg transition-colors ${
                      isSel ? "bg-gold-500 text-night-950" : "bg-white/5 text-gold-400"
                    }`}
                  >
                    <Icon name={o.icon} className="size-[18px]" />
                  </span>
                  <span className="flex-1">{o.value}</span>
                  {isSel && (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} className="size-4 text-gold-400" aria-hidden="true">
                      <path d="m5 12 5 5 9-10" />
                    </svg>
                  )}
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
