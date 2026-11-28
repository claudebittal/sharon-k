import Image from "next/image";
import { Sacramento } from "next/font/google";
import type { Locale } from "@/lib/content";
import { content } from "@/lib/content";
import { serviceIcons } from "./ServiceIcons";

// Temporary signature typeface, pending Sharon's original signature file.
// Other alternatives to compare against: Alex_Brush, Mrs_Saint_Delafield,
// Give_You_Glory, Allura, Pinyon_Script, Yellowtail, Grand_Hotel,
// Bonheur_Royale, WindSong, Mea_Culpa, Lavishly_Yours, Herr_Von_Muellerhoff
// (same next/font/google import pattern — swap the name below and in the
// className/style references).
const signature = Sacramento({ weight: "400", subsets: ["latin"] });

export default function Hero({ locale }: { locale: Locale }) {
  const c = content[locale];
  const heroButtons = c.services.items.filter((item) => item.heroButton);

  return (
    <section className="relative overflow-hidden bg-[color:var(--color-ink-deep)]" id="top">
      <div className="glow-blob bg-[color:var(--color-pink)] opacity-45 w-[420px] h-[420px] -top-40 -start-28" />
      <div className="glow-blob bg-[color:var(--color-violet)] opacity-35 w-[360px] h-[360px] -bottom-40 start-1/4" />
      <div className="glow-blob bg-[color:var(--color-cyan)] opacity-35 w-[420px] h-[420px] -top-24 -end-24" />

      <svg
        aria-hidden="true"
        viewBox="0 0 1000 600"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full opacity-[0.35] mix-blend-screen pointer-events-none"
        fill="none"
      >
        <g strokeWidth="1.5" strokeLinejoin="round">
          <path d="M540 30 L720 90 L600 220 L540 30" stroke="#ff2d8a" />
          <path d="M680 60 L860 10 L820 180 L680 60" stroke="#3fd8e0" />
          <path d="M600 220 L780 260 L700 400" stroke="#8b2fd1" />
          <path d="M760 120 L940 170 L860 320 L760 120" stroke="#3fd8e0" />
          <path d="M520 260 L640 340 L520 430 L460 340 L520 260" stroke="#ff2d8a" />
          <path d="M820 320 L960 380 L880 480" stroke="#8b2fd1" />
        </g>
      </svg>

      <div className="relative z-10 mx-auto max-w-6xl w-full px-5 py-14 sm:py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-14 items-center">
        <div className="max-w-[560px]">
          <h1
            aria-label={c.hero.name}
            className={`${signature.className} text-[color:var(--color-gold)] leading-none text-[clamp(72px,11vw,132px)] mb-1`}
            style={{ textShadow: "0 2px 28px rgba(240,192,90,.35)" }}
          >
            <span aria-hidden="true">Sharon K</span>
          </h1>

          <svg
            aria-hidden="true"
            viewBox="0 0 420 16"
            className="w-[260px] sm:w-[360px] h-auto mb-8 text-[color:var(--color-gold)]"
            fill="none"
          >
            <path
              d="M2 13c90-11 230-11 416-5"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>

          <nav aria-label={locale === "he" ? "תחומי הפעילות" : "The service areas"}>
            <ul className="grid grid-cols-2 gap-3 sm:gap-4 list-none p-0 m-0">
              {heroButtons.map((item) => {
                const Icon = serviceIcons[item.icon];
                return (
                  <li key={item.id}>
                    <a
                      href={`#service-${item.id}`}
                      className="flex h-14 sm:h-16 w-full items-center justify-center gap-2 rounded-full border border-[color:var(--color-gold)]/45 bg-black/35 backdrop-blur-sm px-3 sm:px-4 text-center text-[13px] sm:text-[15px] font-bold leading-snug text-white hover:border-[color:var(--color-gold)] hover:bg-[color:var(--color-gold)]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[color:var(--color-gold)] focus-visible:outline-offset-2 transition-colors"
                    >
                      <Icon size={18} className="shrink-0 text-[color:var(--color-gold)]" />
                      <span>{item.title}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <div className="relative mx-auto w-full max-w-[420px] lg:max-w-none">
          <div
            className="absolute -inset-4 rounded-[40px] opacity-60 blur-2xl"
            style={{ background: "linear-gradient(135deg, var(--color-pink), var(--color-cyan))" }}
            aria-hidden="true"
          />
          <div className="relative aspect-[4/5] rounded-[32px] overflow-hidden shadow-2xl ring-1 ring-white/10">
            <Image
              src="/img/portrait.jpg"
              alt={c.hero.name}
              fill
              priority
              sizes="(min-width: 1024px) 38vw, 90vw"
              className="object-cover contrast-[1.05] saturate-[1.08]"
              style={{ objectPosition: "42% 18%", transform: "scale(2.05)", transformOrigin: "42% 18%" }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
