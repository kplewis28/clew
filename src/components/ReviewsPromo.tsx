import { ArrowUpRight, MessageCircle, Printer, QrCode } from "lucide-react";
import type { Locale } from "@/content/config";
import { reviews, reviewsPath } from "@/content/resenas";
import { reviewsStory } from "@/content/resenasStory";
import { Reveal } from "./Reveal";
import { Highlight } from "./Section";
import { StoryPhoto } from "./ReviewsStory";

const ICONS = [QrCode, Printer, MessageCircle];

// Sección del inicio que lleva al kit gratis de reseñas.
// Cuenta el problema real (el cliente feliz que nunca deja la reseña)
// antes de mostrar lo que se lleva el negocio.
export function ReviewsPromo({ lang }: { lang: Locale }) {
  const t = reviews[lang].promo;
  const s = reviewsStory[lang];
  return (
    <section className="bg-white px-5 py-16 md:px-8 md:py-24">
      <Reveal className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-[#fef7e0] px-3.5 py-1.5 text-sm font-medium">
            {t.kicker}
          </p>
          <h2 className="mt-5 text-[2.1rem] leading-[1.08] font-medium tracking-tight text-balance md:text-5xl">
            {s.title} <Highlight tone="sand">{s.highlight}</Highlight>
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate">{s.intro}</p>
          <ul className="mt-8 space-y-4">
            {t.items.map((item, i) => {
              const Icon = ICONS[i];
              return (
                <li key={item.title} className="flex items-start gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-deep text-lime">
                    <Icon aria-hidden className="size-5" />
                  </span>
                  <span>
                    <span className="block font-medium">{item.title}</span>
                    <span className="block text-slate">{item.text}</span>
                  </span>
                </li>
              );
            })}
          </ul>
          <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3">
            <a
              href={reviewsPath[lang]}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 font-medium text-lime transition-colors hover:bg-deep"
            >
              {t.cta}
              <ArrowUpRight aria-hidden strokeWidth={1.75} className="size-5" />
            </a>
            <span className="text-sm text-ink/55">{s.note}</span>
          </div>
        </div>
        <StoryPhoto lang={lang} src="/resenas/restaurante.jpg" />
      </Reveal>
    </section>
  );
}
