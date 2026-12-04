import Image from "next/image";
import { Fragment } from "react";
import { ArrowDown, ArrowRight, Check, CheckCheck, Eye, Link2, MapPin, QrCode, Star, X } from "lucide-react";
import type { Locale } from "@/content/config";
import { reviewsStory } from "@/content/resenasStory";
import { Highlight } from "./Section";

// Piezas visuales de la historia del kit de reseñas:
// la foto de un negocio real trabajando y la conversación de WhatsApp
// donde se pierde (o se gana) la reseña. Las conversaciones son de ejemplo.

function Stars({ className = "size-4" }: { className?: string }) {
  return (
    <span className="flex gap-0.5" aria-hidden>
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} className={`${className} fill-[#fbbc04] text-[#fbbc04]`} strokeWidth={0} />
      ))}
    </span>
  );
}

function Out({ children, time }: { children: React.ReactNode; time: string }) {
  return (
    <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-md bg-[#d9fdd3] px-3.5 py-2 text-[15px] leading-snug text-ink shadow-sm">
      {children}
      <span className="mt-0.5 flex items-center justify-end gap-1 text-[11px] text-ink/45">
        {time}
        <CheckCheck aria-hidden className="size-3.5 text-[#53bdeb]" />
      </span>
    </div>
  );
}

function In({ children, time }: { children: React.ReactNode; time: string }) {
  return (
    <div className="mr-auto max-w-[85%] rounded-2xl rounded-tl-md bg-white px-3.5 py-2 text-[15px] leading-snug text-ink shadow-sm">
      {children}
      <span className="mt-0.5 block text-right text-[11px] text-ink/45">{time}</span>
    </div>
  );
}

// Conversación de WhatsApp: "before" termina en visto, "after" en reseña nueva.
export function StoryChat({
  lang,
  variant,
  showListing = false,
  className = "",
}: {
  lang: Locale;
  variant: "before" | "after";
  showListing?: boolean;
  className?: string;
}) {
  const t = reviewsStory[lang];
  const before = variant === "before";
  const c = before ? t.before : t.after;

  return (
    <figure className={`overflow-hidden rounded-[1.75rem] bg-white shadow-[0_30px_70px_-30px_rgba(15,21,15,0.55)] ${className}`}>
      <figcaption className="flex items-center justify-between gap-3 bg-[#075e54] px-4 py-3 text-white">
        <span className="flex items-center gap-2.5">
          <span
            className={`flex size-7 items-center justify-center rounded-full ${before ? "bg-[#ea4335]" : "bg-[#25d366]"}`}
          >
            {before ? <X aria-hidden className="size-4" strokeWidth={3} /> : <Check aria-hidden className="size-4" strokeWidth={3} />}
          </span>
          <span className="text-sm font-medium">{c.label}</span>
        </span>
        <span className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-medium tracking-wide uppercase">
          {t.example}
        </span>
      </figcaption>

      <div className="space-y-2 bg-[#efeae2] px-3.5 py-4">
        <Out time="4:32 p. m.">
          {c.ask}
          {!before && (
            <span className="mt-2 flex items-center gap-2 overflow-hidden rounded-xl bg-white/70 p-2">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-white shadow-sm">
                <Star aria-hidden className="size-5 fill-[#fbbc04] text-[#fbbc04]" strokeWidth={0} />
              </span>
              <span className="min-w-0">
                <span className="flex items-center gap-1 truncate text-[13px] font-medium text-[#027eb5]">
                  <Link2 aria-hidden className="size-3.5 shrink-0" />
                  {t.after.link}
                </span>
                <span className="block text-[11px] text-ink/50">Google · ★★★★★</span>
              </span>
            </span>
          )}
        </Out>
        <In time="4:40 p. m.">{c.reply}</In>
        {before && <Out time="4:41 p. m.">{t.before.explain}</Out>}

        {before ? (
          <p className="flex items-center justify-center gap-1.5 pt-2 text-sm font-medium text-[#c5221f]">
            <Eye aria-hidden className="size-4" />
            {t.before.status}
          </p>
        ) : (
          <p className="flex items-center justify-center gap-2 pt-2 text-sm font-medium text-[#137333]">
            <Stars className="size-3.5" />
            {t.after.status}
          </p>
        )}
      </div>

      {showListing && (
        <div className="flex items-center justify-between gap-3 border-t border-ink/10 px-4 py-3.5">
          <span className="flex items-center gap-2 text-sm text-ink/60">
            <span className="font-medium text-ink">Google</span>
            <Stars className="size-3.5" />
          </span>
          <span
            className={`rounded-full px-3 py-1 text-sm font-medium ${before ? "bg-[#fce8e6] text-[#c5221f]" : "bg-[#e6f4ea] text-[#137333]"}`}
          >
            {c.listing}
          </span>
        </div>
      )}
    </figure>
  );
}

// Foto de un negocio real trabajando + la conversación donde se pierde la reseña.
// En celular la conversación va debajo de la foto (montada solo un poco sobre el borde)
// para que nunca tape el texto.
export function StoryPhoto({
  lang,
  src,
  priority = false,
}: {
  lang: Locale;
  src: string;
  priority?: boolean;
}) {
  const t = reviewsStory[lang];
  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none">
      <div aria-hidden className="pointer-events-none absolute -inset-6 rounded-[3rem] bg-lime/35 blur-3xl" />
      <div className="relative ml-auto aspect-[4/5] w-full overflow-hidden rounded-[2rem] lg:w-[86%]">
        <Image
          src={src}
          alt={t.photoAlt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 40vw, 90vw"
          className="object-cover"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
        <span className="absolute top-4 left-4 flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-1.5 text-sm font-medium shadow-md">
          <MapPin aria-hidden className="size-4 fill-[#ea4335] text-white" strokeWidth={1.5} />
          {t.photoTag}
        </span>
      </div>
      <StoryChat
        lang={lang}
        variant="before"
        className="relative z-10 mx-3 -mt-24 sm:mx-8 lg:absolute lg:-bottom-10 lg:-left-6 lg:mx-0 lg:mt-0 lg:w-[20rem]"
      />
    </div>
  );
}

// Mini pantallas que muestran cada acción, paso a paso.
function Screen({ children, dark }: { children: React.ReactNode; dark: boolean }) {
  return (
    <div
      className={`relative flex aspect-[16/9] items-center md:aspect-[4/3] justify-center overflow-hidden rounded-2xl p-4 ${
        dark ? "bg-white/[0.07]" : "bg-sand"
      }`}
    >
      {children}
    </div>
  );
}

function Bubble({ out, children }: { out?: boolean; children: React.ReactNode }) {
  return (
    <div
      className={`max-w-[85%] rounded-xl px-3 py-1.5 text-[13px] leading-snug text-ink shadow-sm ${
        out ? "ml-auto rounded-tr-sm bg-[#d9fdd3]" : "mr-auto rounded-tl-sm bg-white"
      }`}
    >
      {children}
    </div>
  );
}

function SceneWithout({ step, lang }: { step: number; lang: Locale }) {
  const es = lang === "es";
  if (step === 0)
    return (
      <div className="w-full max-w-[15rem] space-y-1.5 rounded-xl bg-[#efeae2] p-3">
        <Bubble out>{es ? "¿Nos dejas una reseña en Google? 🙏" : "Would you leave us a Google review? 🙏"}</Bubble>
        <Bubble>{es ? "¡Claro! ¿Dónde?" : "Sure! Where?"}</Bubble>
      </div>
    );
  if (step === 1)
    return (
      <div className="w-full max-w-[15rem] rounded-xl bg-white p-3 shadow-sm">
        <div className="flex items-center gap-2 rounded-full border border-ink/15 px-3 py-1.5 text-[13px] text-ink/60">
          <MapPin aria-hidden className="size-3.5 text-[#ea4335]" />
          {es ? "La Esqu|" : "La Esqu|"}
        </div>
        {[0, 1, 2].map((r) => (
          <div key={r} className="mt-2 flex items-center gap-2">
            <MapPin aria-hidden className="size-3.5 shrink-0 text-ink/30" />
            <span className="h-2 rounded-full bg-ink/10" style={{ width: `${80 - r * 15}%` }} />
          </div>
        ))}
        <p className="mt-2 text-center text-xs font-medium text-ink/50">{es ? "¿Cuál es? ¿Dónde está el botón?" : "Which one? Where's the button?"}</p>
      </div>
    );
  return (
    <div className="w-full max-w-[15rem] space-y-1.5 rounded-xl bg-[#efeae2] p-3">
      <Bubble out>{es ? "Búscanos en Google Maps y bajas hasta…" : "Search us on Google Maps and scroll to…"}</Bubble>
      <p className="flex items-center justify-center gap-1.5 pt-1 text-xs font-medium text-[#c5221f]">
        <Eye aria-hidden className="size-3.5" />
        {es ? "Visto · sin respuesta" : "Seen · no reply"}
      </p>
    </div>
  );
}

function SceneWith({ step, lang }: { step: number; lang: Locale }) {
  const es = lang === "es";
  if (step === 0)
    return (
      <div className="relative flex size-32 items-center justify-center">
        {/* Esquinas de la cámara del celular */}
        {["top-0 left-0 border-t-2 border-l-2", "top-0 right-0 border-t-2 border-r-2", "bottom-0 left-0 border-b-2 border-l-2", "right-0 bottom-0 border-r-2 border-b-2"].map((c) => (
          <span key={c} aria-hidden className={`absolute size-6 rounded-sm border-lime ${c}`} />
        ))}
        <div className="flex flex-col items-center rounded-lg bg-white p-2.5 shadow-lg">
          <span className="text-[9px] font-medium text-ink">{es ? "Déjanos tu reseña" : "Leave us a review"}</span>
          <QrCode aria-hidden className="mt-1 size-14 text-ink" strokeWidth={1.5} />
        </div>
      </div>
    );
  if (step === 1)
    return (
      <div className="w-full max-w-[15rem] rounded-xl bg-white p-4 text-center shadow-sm">
        <p className="text-[13px] font-medium text-ink">{es ? "Tu negocio" : "Your business"}</p>
        <p className="text-[11px] text-ink/50">{es ? "Califica tu experiencia" : "Rate your experience"}</p>
        <div className="mt-2 flex justify-center">
          <Stars className="size-6" />
        </div>
        <span className="mt-3 inline-block rounded-full bg-[#1a73e8] px-4 py-1 text-[11px] font-medium text-white">
          {es ? "Publicar" : "Post"}
        </span>
      </div>
    );
  return (
    <div className="w-full max-w-[15rem] rounded-xl bg-white p-4 text-center shadow-sm">
      <span className="mx-auto flex size-10 items-center justify-center rounded-full bg-[#e6f4ea]">
        <Check aria-hidden className="size-6 text-[#137333]" strokeWidth={3} />
      </span>
      <p className="mt-2 text-[13px] font-medium text-ink">{es ? "¡Reseña publicada!" : "Review posted!"}</p>
      <div className="mt-1 flex justify-center">
        <Stars className="size-3.5" />
      </div>
    </div>
  );
}

// Sin el kit / con el kit: cada paso se ve como una acción en pantalla.
export function ReviewsComparison({ lang }: { lang: Locale }) {
  const t = reviewsStory[lang];
  const rows = [
    { c: t.without, dark: false },
    { c: t.withKit, dark: true },
  ];
  return (
    <section>
      <div className="max-w-3xl">
        <h2 className="text-[2rem] leading-[1.12] font-medium tracking-tight text-balance md:text-5xl md:leading-[1.1]">
          {t.punch} <Highlight tone="sand">{t.punchSub}</Highlight>
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-slate">{t.compareSub}</p>
      </div>

      <div className="mt-12 space-y-5 md:mt-14">
        {rows.map(({ c, dark }) => (
          <div key={c.label} className={`rounded-[2rem] p-6 md:p-9 ${dark ? "bg-deep text-white" : "bg-white text-ink"}`}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span
                className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-medium ${
                  dark ? "bg-lime text-ink" : "bg-sand text-ink"
                }`}
              >
                {dark ? (
                  <Check aria-hidden className="size-4" strokeWidth={2.75} />
                ) : (
                  <X aria-hidden className="size-4 text-[#c5221f]" strokeWidth={2.75} />
                )}
                {c.label}
              </span>
              <span className="flex items-center gap-2 font-medium">
                {dark ? <Stars className="size-4" /> : <Eye aria-hidden className="size-4 text-[#c5221f]" />}
                <span className={dark ? "text-lime" : "text-[#c5221f]"}>{c.result}</span>
              </span>
            </div>

            <ol className="mt-7 grid items-start gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:gap-4">
              {c.steps.map((step, i) => (
                <Fragment key={step}>
                  {i > 0 && (
                    <li aria-hidden className={`flex justify-center md:-mt-10 md:self-center ${dark ? "text-lime" : "text-ink/30"}`}>
                      <ArrowRight className="hidden size-6 md:block" strokeWidth={2} />
                      <ArrowDown className="size-6 md:hidden" strokeWidth={2} />
                    </li>
                  )}
                  <li>
                    <Screen dark={dark}>
                      {dark ? <SceneWith step={i} lang={lang} /> : <SceneWithout step={i} lang={lang} />}
                    </Screen>
                    <p className={`mt-3 text-base leading-snug font-medium ${dark ? "text-white" : "text-ink/75"}`}>{step}</p>
                  </li>
                </Fragment>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </section>
  );
}
