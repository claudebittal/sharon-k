import Image from "next/image";
import type { Locale } from "@/lib/content";
import { content } from "@/lib/content";
import VideoLightbox from "./VideoLightbox";

export default function Stages({ locale }: { locale: Locale }) {
  const c = content[locale];
  const doubled = [...c.stages.venues, ...c.stages.venues];

  return (
    <section id="stages" className="py-12 sm:py-16">
      <div className="overflow-hidden border-y border-white/10 py-3 mb-10 bg-black/20">
        <div className="flex gap-10 w-max animate-[marquee_28s_linear_infinite] motion-reduce:animate-none whitespace-nowrap font-black text-lg text-[color:var(--color-mute)]">
          {doubled.map((v, i) => (
            <span key={`${v}-${i}`}>
              {v} <span className="text-[color:var(--color-gold)] mx-2">♪</span>
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-5">
        <p className="text-xs font-bold tracking-[0.1em] text-[color:var(--color-pink)] uppercase mb-2">
          {c.stages.eyebrow}
        </p>
        <h2 className="font-black text-3xl sm:text-4xl mb-8">{c.stages.heading}</h2>

        <VideoLightbox
          locale={locale}
          title={c.stages.mainVideo.title}
          href={c.stages.mainVideo.href}
          className="group relative block w-full aspect-video rounded-2xl overflow-hidden mb-10 text-start"
        >
          <Image
            src={c.stages.mainVideo.poster}
            alt={c.stages.mainVideo.title}
            fill
            sizes="(min-width: 1024px) 70vw, 100vw"
            className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[color:var(--color-gold)]/90 text-[#1c0e2a] shadow-2xl group-hover:scale-110 transition-transform">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </span>
          <span className="absolute bottom-4 start-5 end-5">
            <b className="block font-black text-lg sm:text-xl text-white">{c.stages.mainVideo.title}</b>
            <small className="block text-[color:var(--color-mute)] text-sm">{c.stages.mainVideo.subtitle}</small>
          </span>
        </VideoLightbox>

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 list-none p-0">
          {c.stages.videos.map((v) =>
            v.poster ? (
              <li key={v.href}>
                <VideoLightbox
                  locale={locale}
                  title={v.title}
                  href={v.href}
                  className="group relative block w-full aspect-video rounded-xl overflow-hidden text-start"
                >
                  <Image src={v.poster} alt={v.title} fill sizes="(min-width: 640px) 45vw, 90vw" className="object-cover group-hover:scale-[1.03] transition-transform duration-300" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-transparent" />
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="flex items-center justify-center w-11 h-11 rounded-full bg-[color:var(--color-gold)]/90 text-[#1c0e2a] group-hover:scale-110 transition-transform">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </span>
                  </span>
                  <span className="absolute bottom-3 start-4 end-4">
                    <b className="block font-bold text-white">{v.title}</b>
                    <small className="block text-[color:var(--color-mute)] text-xs">{v.subtitle}</small>
                  </span>
                </VideoLightbox>
              </li>
            ) : (
              <li key={v.href}>
                <VideoLightbox
                  locale={locale}
                  title={v.title}
                  href={v.href}
                  className="w-full flex items-center justify-between gap-4 rounded-xl border border-white/15 px-4 py-3 text-start hover:border-[color:var(--color-gold)] transition-colors"
                >
                  <span>
                    <b className="block font-bold">{v.title}</b>
                    <small className="block text-[color:var(--color-mute)] text-sm">{v.subtitle}</small>
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[color:var(--color-gold)] font-bold text-sm whitespace-nowrap">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                    {locale === "he" ? "נגינה" : "Play"}
                  </span>
                </VideoLightbox>
              </li>
            )
          )}
        </ul>
      </div>
    </section>
  );
}
