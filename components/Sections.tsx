import { areas, credentials, services, site, steps, waLink } from "@/lib/site";
import { Icon, WhatsAppIcon } from "./Icon";
import { Reveal } from "./Reveal";
import { Social } from "./Social";

function Heading({ kicker, title, text, light }: { kicker: string; title: string; text?: string; light?: boolean }) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <span className={`mb-3 inline-flex items-center gap-3 text-sm font-medium ${light ? "text-gold-400" : "text-gold-600"}`}>
        <span className="h-px w-8 bg-current" />
        {kicker}
      </span>
      <h2 className={`text-4xl font-bold leading-tight sm:text-5xl ${light ? "text-white" : "text-white"}`}>{title}</h2>
      {text && <p className={`mt-4 text-lg ${light ? "text-white/70" : "text-muted"}`}>{text}</p>}
    </Reveal>
  );
}

export function Facts() {
  const facts = [
    { b: "جامعة حلوان", s: "ليسانس الحقوق" },
    { b: "ماجستير", s: "في القانون الخاص" },
    { b: "أونلاين", s: "استشارات عن بُعد" },
    { b: "كل الفروع", s: "مدني، جنائي، أسرة، عمل، تجاري" },
  ];
  return (
    <section className="relative z-10 -mt-px bg-night-950 text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px bg-white/10 lg:grid-cols-4">
        {facts.map((f, i) => (
          <Reveal key={f.b} delay={i * 0.08} y={16} className="bg-night-950 px-5 py-7 sm:px-8">
            <b className="block font-display text-2xl text-gold-400 sm:text-3xl">{f.b}</b>
            <span className="text-sm text-white/65 sm:text-base">{f.s}</span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="relative overflow-hidden py-24 sm:py-32">
      <div className="orb orb-c absolute -left-40 top-20 size-[560px]" />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-2 lg:gap-20">
        <div>
          <Heading kicker="نبذة" title="من هو أحمد العربي" />
          <Reveal delay={0.1} className="space-y-5 text-lg leading-relaxed text-muted">
            <p>
              محامٍ مصري خريج كلية الحقوق جامعة حلوان، وحاصل على الماجستير في القانون الخاص، وهو ما يمنحه أساسًا علميًا
              متينًا في العقود والمعاملات المدنية والتجارية وقضايا الأسرة.
            </p>
            <p>
              يعمل في مختلف فروع القانون، في الاستشارات القانونية وصياغة العقود ورفع الدعاوى ومتابعتها أمام جميع
              المحاكم. ويهتم بأن يفهم الموكل موقفه القانوني بلغة بسيطة، وأن يعرف الخطوة التالية في قضيته دائمًا.
            </p>
            <p>
              وبفضل دراسته للغة الإنجليزية والتحول الرقمي، يتعامل مع المستندات الأجنبية ويقدم الاستشارات أونلاين
              لمن لا يستطيع الحضور إلى المكتب.
            </p>
          </Reveal>
          <Reveal delay={0.2} className="mt-8 flex items-center gap-3 rounded-2xl border border-gold-500/20 bg-gold-500/5 p-5 text-white">
            <Icon name="lock" className="size-7 shrink-0 text-gold-600" />
            <p className="font-medium">كل ما تقوله للمحامي محمي بسرية المهنة، ولا يُشارك مع أي طرف.</p>
          </Reveal>
        </div>

        <div className="grid content-center gap-4">
          {credentials.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.1}>
              <div className="group flex items-start gap-5 rounded-2xl border border-white/10 bg-night-800 p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-gold-500/50 hover:shadow-xl hover:shadow-gold-500/5">
                <span className="grid size-14 shrink-0 place-items-center rounded-xl bg-night-900 text-gold-400 transition group-hover:bg-gold-500 group-hover:text-night-950">
                  <Icon name={c.icon} className="size-7" />
                </span>
                <span>
                  <b className="block font-display text-xl text-white">{c.title}</b>
                  <span className="text-muted">{c.text}</span>
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Areas() {
  return (
    <section id="areas" className="relative overflow-hidden border-y border-white/5 bg-night-950 py-24 text-white sm:py-32">
      <div className="bg-grain absolute inset-0" />
      <div className="orb orb-b absolute -right-40 top-10 size-[640px]" />
      <div className="orb orb-c absolute -left-40 bottom-0 size-[520px]" />
      <div className="relative mx-auto max-w-7xl px-5">
        <Heading
          light
          kicker="التخصصات"
          title="مجالات العمل"
          text="يتولى المستشار أحمد العربي القضايا والاستشارات في جميع فروع القانون، ومنها:"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {areas.map((a, i) => (
            <Reveal key={a.title} delay={(i % 4) * 0.08}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition duration-500 hover:-translate-y-1.5 hover:border-gold-500/40 hover:bg-white/[0.07]">
                <div className="absolute -left-10 -top-10 size-32 rounded-full bg-gold-500/0 blur-2xl transition duration-500 group-hover:bg-gold-500/20" />
                <Icon name={a.icon} className="relative mb-5 size-10 text-gold-400 transition duration-500 group-hover:scale-110" />
                <h3 className="relative mb-2 text-2xl font-bold">{a.title}</h3>
                <p className="relative leading-relaxed text-white/65">{a.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section id="services" className="relative overflow-hidden py-24 sm:py-32">
      <div className="orb orb-a absolute -right-60 top-0 size-[620px]" />
      <div className="relative mx-auto max-w-7xl px-5">
        <Heading kicker="الخدمات" title="إزاي أقدر أساعدك" text="من سؤال قانوني سريع إلى قضية كاملة أمام المحكمة." />
        <div className="grid gap-6 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.12}>
              <div className="group relative h-full overflow-hidden rounded-3xl bg-night-800 p-8 ring-1 ring-white/10 transition duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-gold-500/10 hover:ring-gold-500/30">
                <div className="absolute inset-x-0 bottom-0 h-1 origin-right scale-x-0 bg-gradient-to-l from-gold-500 to-gold-300 transition-transform duration-500 group-hover:scale-x-100" />
                <span className="inline-block rounded-full bg-gold-500/10 px-4 py-1 text-sm font-medium text-gold-600">{s.tag}</span>
                <h3 className="mt-5 text-3xl font-bold text-white">{s.title}</h3>
                <p className="mt-3 text-lg leading-relaxed text-muted">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Steps() {
  return (
    <section id="how" className="relative overflow-hidden border-y border-white/5 bg-night-800 py-24 sm:py-32">
      <div className="orb orb-b absolute -left-60 -top-40 size-[600px]" />
      <div className="relative mx-auto max-w-7xl px-5">
        <Heading kicker="خطوات التعامل" title="كيف نبدأ؟" />
        <div className="grid gap-10 md:grid-cols-4 md:gap-6">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.15} className="relative">
              <div className="flex gap-5 md:block">
                {i < steps.length - 1 && (
                  <span className="absolute right-7 top-14 hidden h-px w-[calc(100%-1.5rem)] bg-gradient-to-l from-gold-500 to-gold-500/0 md:block" />
                )}
                <span className="relative grid size-14 shrink-0 place-items-center rounded-full bg-night-900 font-display text-2xl font-bold text-gold-400 ring-8 ring-night-800 border border-gold-500/30">
                  {(i + 1).toLocaleString("ar-EG")}
                </span>
                <span className="md:mt-6 md:block">
                  <b className="block font-display text-xl text-white">{s.title}</b>
                  <span className="mt-1 block text-muted">{s.text}</span>
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-night-950 py-10 text-white/60">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 text-sm">
        <p>
          <b className="font-display text-lg font-black text-white">{site.name}</b> — {site.degree}
        </p>
        <Social />
        <p>© {new Date().getFullYear()} جميع الحقوق محفوظة</p>
      </div>
    </footer>
  );
}

export function WhatsAppFloat() {
  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noopener"
      aria-label="تواصل على واتساب"
      className="fixed bottom-5 left-5 z-40 grid size-15 place-items-center rounded-full bg-wa text-white shadow-2xl shadow-black/30 transition hover:scale-110"
    >
      <span className="absolute inset-0 animate-ping-slow rounded-full bg-wa/50" />
      <WhatsAppIcon className="relative size-8" />
    </a>
  );
}
