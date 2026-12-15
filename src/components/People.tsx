import Image from "next/image";
import type { Content } from "@/content";
import { Reveal } from "./Reveal";
import { Section, SectionHeading } from "./Section";

// Personas trabajando, para que se vea a quién le sirve un sistema de clew.
export function People({ t }: { t: Content }) {
  const p = t.people;
  return (
    <Section id="para-quien" tone="cream">
      <SectionHeading kicker={p.kicker} title={p.title} highlight={p.highlight} subtitle={p.subtitle} />
      <ul className="mt-12 grid grid-cols-2 gap-3 md:mt-16 md:grid-cols-4 md:gap-5">
        {p.items.map((item, i) => (
          <li key={item.who} className={i % 2 ? "md:mt-10" : ""}>
            <Reveal delay={i * 90} className="group">
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-deep">
                <Image
                  src={item.photo}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 768px) 25vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute bottom-3 left-3 right-3 rounded-xl bg-cream/95 px-3 py-2.5 text-deep shadow-[0_12px_30px_-12px_rgba(0,0,0,0.5)] md:bottom-4 md:left-4 md:right-4 md:px-4 md:py-3">
                  <span className="block font-mono text-[0.62rem] tracking-[0.12em] text-cobalt uppercase md:text-[0.68rem]">{p.tag}</span>
                  <span className="mt-0.5 block text-sm leading-tight font-extrabold tracking-[-0.02em] md:text-base">{item.system}</span>
                </span>
              </div>
              <p className="mt-3 text-[15px] leading-snug font-medium md:text-base">{item.who}</p>
            </Reveal>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-xs text-deep/55">{p.note}</p>
    </Section>
  );
}
