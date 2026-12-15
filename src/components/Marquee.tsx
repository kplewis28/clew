import type { Content } from "@/content";

// Cinta lima con lo que resuelve un sistema de clew. Es decorativa.
export function Marquee({ t }: { t: Content }) {
  const words = Array.from({ length: 3 }, () => t.marquee).flat();

  return (
    <div aria-hidden className="overflow-hidden bg-lime py-4 text-deep md:py-5">
      <div className="marquee-track flex w-max">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0 items-center">
            {words.map((word, index) => (
              <li key={index} className="flex items-center font-mono text-sm font-medium tracking-[0.14em] uppercase md:text-base">
                <span className="px-5 md:px-7">{word}</span>
                <span className="text-deep/70">✳</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
