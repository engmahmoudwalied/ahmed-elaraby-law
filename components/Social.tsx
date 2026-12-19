import { site } from "@/lib/site";
import { FacebookIcon, InstagramIcon } from "./Icon";

const links = [
  { href: site.facebook, label: "فيسبوك", Icon: FacebookIcon },
  { href: site.instagram, label: "إنستجرام", Icon: InstagramIcon },
];

/** أزرار فيسبوك وإنستجرام */
export function Social({ withLabels = false }: { withLabels?: boolean }) {
  return (
    <div className="flex flex-wrap gap-3">
      {links.map(({ href, label, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener"
          aria-label={label}
          className={`group inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-gold-500/30 bg-white/5 text-white/85 transition hover:-translate-y-0.5 hover:border-gold-400 hover:bg-gold-500 hover:text-night-950 ${
            withLabels ? "px-5 font-bold" : "size-12"
          }`}
        >
          <Icon className="size-5" />
          {withLabels && <span>{label}</span>}
        </a>
      ))}
    </div>
  );
}
