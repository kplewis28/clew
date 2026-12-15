import Image from "next/image";
import type { Content } from "@/content";
import { Reveal } from "./Reveal";
import { Ribbon } from "./Ribbon";
import { ListenPicker } from "./ListenPicker";

export function FinalCta({ t }: { t: Content }) {
  return (
    <section id="agenda" className="relative overflow-hidden bg-deep py-24 text-white md:py-36">
      {/* La cinta lima animada del moodboard (reacciona al cursor) */}
      <Ribbon className="pointer-events-none absolute right-0 bottom-0 hidden w-[min(62%,920px)] max-w-none translate-y-[30%] opacity-90 md:block" />

      <Reveal className="relative mx-auto w-full max-w-6xl px-5 md:px-8">
        <p className="mb-6 font-mono text-xs tracking-[0.16em] text-lime uppercase">{t.finalCta.kicker}</p>
        <h2 className="max-w-4xl text-[2.5rem] leading-[1.04] font-extrabold tracking-[-0.045em] text-balance md:text-7xl">
          {t.finalCta.title} <span className="font-serif font-normal tracking-normal text-lime italic">{t.finalCta.highlight}</span>
        </h2>
        <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/75 md:text-xl">
          {t.finalCta.text}
        </p>
        <p className="mt-7 flex items-center gap-3">
          <span className="relative size-14 shrink-0 overflow-hidden rounded-full ring-2 ring-lime">
            <Image src="/cindy-lewis.jpg" alt="" fill sizes="56px" className="object-cover object-[50%_35%]" />
          </span>
          <span className="rounded-2xl rounded-bl-sm bg-white px-4 py-2.5 text-[15px] font-medium text-deep">{t.finalCta.person}</span>
        </p>
        <div className="mt-10 flex max-w-3xl flex-col items-start gap-6">
          <ListenPicker
            options={t.finalCta.options}
            hint={t.finalCta.hint}
            button={t.finalCta.button}
            message={t.finalCta.message}
            empty={t.finalCta.empty}
          />
          <p className="max-w-xl text-sm text-white/65">
            {t.consent.before}
            <a href={t.ui.privacyHref} className="underline underline-offset-2 hover:text-lime">
              {t.consent.link}
            </a>
            {t.consent.after}
          </p>
        </div>
      </Reveal>
    </section>
  );
}
