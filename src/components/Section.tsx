import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

const tones = {
  sand: "bg-cream text-deep",
  paper: "bg-cream text-deep",
  cream: "bg-cream text-deep",
  deep: "bg-deep text-white",
  lime: "bg-lime text-deep",
};

export type Tone = keyof typeof tones;

type SectionProps = {
  id?: string;
  tone?: Tone;
  children: ReactNode;
};

export function Section({ id, tone = "cream", children }: SectionProps) {
  return (
    <section id={id} className={`${tones[tone]} relative overflow-hidden py-20 md:py-28`}>
      <div className="relative mx-auto w-full max-w-6xl px-5 md:px-8">{children}</div>
    </section>
  );
}

// La parte resaltada del titular va en cursiva editorial: lima sobre oscuro y
// cobalto sobre claro o sobre lima.
const highlights: Record<Tone, string> = {
  deep: "text-lime",
  sand: "text-cobalt",
  paper: "text-cobalt",
  cream: "text-cobalt",
  lime: "text-cobalt",
};

export function Highlight({ tone, children }: { tone: Tone; children: ReactNode }) {
  return (
    <span className={`font-serif text-[1.08em] font-normal tracking-[-0.01em] italic ${highlights[tone]}`}>{children}</span>
  );
}

// Rótulo técnico en mono sobre cada titular.
export function Kicker({ tone = "cream", children }: { tone?: Tone; children: ReactNode }) {
  const color = tone === "deep" ? "text-lime" : tone === "lime" ? "text-deep" : "text-cobalt";
  return <p className={`mb-5 font-mono text-xs tracking-[0.16em] uppercase ${color}`}>{children}</p>;
}

type HeadingProps = {
  title: string;
  highlight?: string;
  subtitle?: string;
  kicker?: string;
  tone?: Tone;
};

export function SectionHeading({ title, highlight, subtitle, kicker, tone = "cream" }: HeadingProps) {
  const subtitleColor = tone === "deep" ? "text-white/75" : "text-deep/75";

  return (
    <Reveal className="max-w-3xl">
      {kicker ? <Kicker tone={tone}>{kicker}</Kicker> : null}
      <h2 className="text-[2.3rem] leading-[1.02] font-extrabold tracking-[-0.04em] text-balance md:text-6xl md:leading-[0.98]">
        {title}
        {highlight ? (
          <>
            {" "}
            <Highlight tone={tone}>{highlight}</Highlight>
          </>
        ) : null}
      </h2>
      {subtitle ? <p className={`mt-5 text-lg leading-relaxed ${subtitleColor}`}>{subtitle}</p> : null}
    </Reveal>
  );
}
