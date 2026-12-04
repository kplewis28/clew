import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowDown, Check, Star } from "lucide-react";
import { ReviewKit } from "@/components/ReviewKit";
import { ReviewsComparison, StoryPhoto } from "@/components/ReviewsStory";
import { reviewsStory } from "@/content/resenasStory";
import { SubpageHeader } from "@/components/SubpageHeader";
import { Highlight } from "@/components/Section";
import { reviews, reviewsPath } from "@/content/resenas";
import { isLocale, localePath } from "@/content/config";

export async function generateMetadata({ params }: PageProps<"/[lang]/resenas">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = reviews[lang];
  return {
    title: t.seoTitle,
    description: t.seoDescription,
    alternates: {
      canonical: reviewsPath[lang],
      languages: { "es-CO": reviewsPath.es, en: reviewsPath.en, "x-default": reviewsPath.es },
    },
    openGraph: { title: t.seoTitle, description: t.seoDescription, url: reviewsPath[lang] },
  };
}

export default async function ReviewsPage({ params }: PageProps<"/[lang]/resenas">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = reviews[lang];
  const s = reviewsStory[lang];

  return (
    <>
      <SubpageHeader homeHref={localePath[lang]} homeAria={t.back} backHref={localePath[lang]} backLabel={t.back} />
      <main className="mx-auto w-full max-w-6xl px-5 py-14 md:px-8 md:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-14">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-sm font-medium">
              <Star aria-hidden className="size-4 fill-[#fbbc04] text-[#fbbc04]" strokeWidth={0} />
              {s.eyebrow}
            </p>
            <h1 className="mt-5 max-w-3xl text-[2.4rem] leading-[1.05] font-medium tracking-tight text-balance md:text-6xl">
              {s.title} <Highlight tone="sand">{s.highlight}</Highlight>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate">{s.intro}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {t.perks.map((perk) => (
                <li key={perk} className="flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-sm font-medium">
                  <Check aria-hidden className="size-4 text-[#0f9d58]" strokeWidth={2.5} />
                  {perk}
                </li>
              ))}
            </ul>
            <a
              href="#kit"
              className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 font-medium text-lime transition-colors hover:bg-deep"
            >
              {t.heroCta}
              <ArrowDown aria-hidden className="size-5" />
            </a>
          </div>
          <StoryPhoto lang={lang} src="/resenas/restaurante.jpg" priority />
        </div>
        <div className="mt-20 md:mt-28">
          <ReviewsComparison lang={lang} />
        </div>
        <div id="kit" className="mt-20 scroll-mt-24 md:mt-28">
          <ReviewKit lang={lang} />
        </div>
        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-ink/60">{t.note}</p>
      </main>
    </>
  );
}
