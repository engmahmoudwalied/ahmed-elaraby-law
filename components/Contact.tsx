"use client";

import { useMemo, useState } from "react";
import { areas, site, telLink } from "@/lib/site";
import { Icon, WhatsAppIcon } from "./Icon";
import { Reveal } from "./Reveal";
import { Social } from "./Social";

const types = [...areas.map((a) => a.title), "أخرى"];

export function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", type: "", msg: "" });
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const href = useMemo(() => {
    const lines = ["السلام عليكم أستاذ أحمد،"];
    if (form.name.trim()) lines.push(`الاسم: ${form.name.trim()}`);
    if (form.phone.trim()) lines.push(`الموبايل: ${form.phone.trim()}`);
    if (form.type) lines.push(`نوع القضية: ${form.type}`);
    lines.push(form.msg.trim() ? `المشكلة: ${form.msg.trim()}` : "محتاج استشارة قانونية.");
    return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
  }, [form]);

  const input =
    "w-full min-h-12 rounded-xl border border-white/10 bg-night-900 px-4 py-3 text-base text-ink outline-none transition placeholder:text-muted/60 focus:border-gold-500 focus:bg-night-950 focus:ring-4 focus:ring-gold-500/15";

  const info = [
    { icon: "phone", label: "الهاتف وواتساب", value: site.phoneDisplay, href: telLink as string | undefined, ltr: true, external: false },
    { icon: "pin", label: "عنوان المكتب", value: site.address, href: site.mapsUrl as string | undefined, external: true, ltr: false },
    { icon: "clock", label: "مواعيد العمل", value: site.hours, href: undefined as string | undefined, external: false, ltr: false },
  ];

  return (
    <section id="contact" className="relative overflow-hidden bg-night-900 py-24 text-white sm:py-32">
      <div className="bg-grain absolute inset-0" />
      <div className="orb orb-a absolute -bottom-60 left-1/4 size-[700px]" />
      <div className="orb orb-c absolute -top-40 right-0 size-[480px]" />

      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-[1fr_1.15fr]">
        <Reveal>
          <span className="mb-3 inline-flex items-center gap-3 text-sm font-medium text-gold-400">
            <span className="h-px w-8 bg-current" />
            تواصل
          </span>
          <h2 className="text-4xl font-bold leading-tight sm:text-5xl">تواصل مع المستشار</h2>
          <p className="mt-4 max-w-md text-lg text-white/70">
            ابعت رسالتك على واتساب أو اتصل مباشرة، وهيتم الرد عليك في أقرب وقت. كل ما تقوله يُعامل بسرية تامة.
          </p>

          <ul className="mt-10 space-y-6">
            {info.map((i) => (
              <li key={i.label} className="flex items-center gap-4">
                <span className="grid size-13 shrink-0 place-items-center rounded-2xl border border-gold-500/30 bg-white/5 text-gold-400">
                  <Icon name={i.icon} />
                </span>
                <span>
                  <small className="block text-sm text-white/55">{i.label}</small>
                  {i.href ? (
                    <a href={i.href} dir={i.ltr ? "ltr" : undefined} target={i.external ? "_blank" : undefined} rel={i.external ? "noopener" : undefined} className="text-xl font-bold hover:text-gold-300">
                      {i.value}
                    </a>
                  ) : (
                    <b className="text-xl">{i.value}</b>
                  )}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <small className="mb-3 block text-sm text-white/55">تابعه على السوشيال ميديا</small>
            <Social withLabels />
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              window.open(href, "_blank", "noopener");
            }}
            className="grid gap-5 rounded-3xl border border-white/10 bg-night-800 p-6 text-ink shadow-2xl shadow-black/30 sm:p-9"
          >
            <h3 className="text-3xl font-bold text-white">اطلب استشارة</h3>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-medium">
                الاسم
                <input id="c-name" value={form.name} onChange={set("name")} autoComplete="name" placeholder="اسمك" className={input} />
              </label>
              <label className="grid gap-2 text-sm font-medium">
                رقم الموبايل
                <input id="c-phone" value={form.phone} onChange={set("phone")} type="tel" inputMode="tel" autoComplete="tel" placeholder="01xxxxxxxxx" dir="ltr" className={`${input} text-right`} />
              </label>
            </div>
            <label className="grid gap-2 text-sm font-medium">
              نوع القضية
              <select id="c-type" value={form.type} onChange={set("type")} className={input}>
                <option value="">اختر نوع القضية</option>
                {types.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </label>
            <label className="grid gap-2 text-sm font-medium">
              اكتب مشكلتك باختصار
              <textarea id="c-msg" value={form.msg} onChange={set("msg")} rows={4} placeholder="مثال: عندي نزاع على عقد إيجار وعايز أعرف حقوقي" className={`${input} resize-y`} />
            </label>
            <button
              type="submit"
              className="inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full bg-wa font-bold text-white shadow-lg shadow-wa/30 transition hover:-translate-y-0.5 hover:brightness-110"
            >
              <WhatsAppIcon />
              إرسال على واتساب
            </button>
            <p className="text-center text-sm text-muted">هيفتح واتساب ورسالتك جاهزة، وانت تضغط إرسال.</p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
