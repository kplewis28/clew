"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, QrCode, Star, X } from "lucide-react";
import type { Locale } from "@/content/config";
import { reviewsPath } from "@/content/resenas";

// Aviso flotante y pequeño que lleva al kit gratis de reseñas.
// Aparece al bajar un poco (no tapa la portada) y se puede cerrar.
const copy: Record<Locale, { tag: string; title: string; cta: string; close: string }> = {
  es: { tag: "Kit gratis", title: "Más reseñas en Google", cta: "Crear mi kit", close: "Cerrar aviso" },
  en: { tag: "Free kit", title: "More Google reviews", cta: "Create my kit", close: "Close notice" },
};
const KEY = "clew-kit-resenas-cerrado";

export function ReviewsPromo({ lang }: { lang: Locale }) {
  const t = copy[lang];
  const [closed, setClosed] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [nearEnd, setNearEnd] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 480);
    // Se lee después del primer pintado: si ya lo cerró en esta visita, no vuelve a salir.
    const id = window.requestAnimationFrame(() => {
      let wasClosed = false;
      try {
        wasClosed = window.sessionStorage.getItem(KEY) === "1";
      } catch {}
      setClosed(wasClosed);
      onScroll();
    });
    window.addEventListener("scroll", onScroll, { passive: true });

    // Se esconde al llegar al formulario final y al pie de página, para no tapar
    // los botones, los enlaces ni el aviso de privacidad.
    const ends = [document.getElementById("agenda"), document.querySelector("footer")].filter(Boolean) as Element[];
    const seen = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) seen.add(e.target);
        else seen.delete(e.target);
      }
      setNearEnd(seen.size > 0);
    });
    ends.forEach((el) => io.observe(el));

    return () => {
      io.disconnect();
      window.cancelAnimationFrame(id);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const close = () => {
    setClosed(true);
    try {
      window.sessionStorage.setItem(KEY, "1");
    } catch {}
  };

  if (closed) return null;

  return (
    <aside
      aria-label={t.title}
      className={`fixed inset-x-3 bottom-[calc(84px+env(safe-area-inset-bottom))] z-40 transition-all duration-300 md:inset-x-auto md:bottom-6 md:left-6 ${
        scrolled && !nearEnd ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <div className="flex items-center gap-3 rounded-full border border-lime/40 bg-deep py-2 pr-2 pl-2 text-white shadow-[0_12px_32px_-10px_rgba(0,0,0,0.55)] md:w-max">
        <a href={reviewsPath[lang]} className="group flex min-w-0 flex-1 items-center gap-3">
          {/* Miniatura: el aviso impreso con QR y 5 estrellas que recibe el negocio */}
          <span
            aria-hidden
            className="relative -my-5 ml-1 flex w-[52px] shrink-0 -rotate-6 flex-col items-center rounded-xl bg-white px-1.5 pt-1.5 pb-1 text-ink shadow-[0_8px_18px_-6px_rgba(0,0,0,0.6)] ring-2 ring-lime transition-transform duration-300 group-hover:rotate-0 group-hover:scale-105"
          >
            <QrCode className="size-9" strokeWidth={1.5} />
            <span className="mt-0.5 flex gap-px">
              {Array.from({ length: 5 }, (_, i) => (
                <Star key={i} className="size-[7px] fill-[#fbbc04] text-[#fbbc04]" strokeWidth={0} />
              ))}
            </span>
            <span className="absolute -top-2 -right-2.5 rounded-full bg-lime px-1.5 py-px text-[10px] leading-4 font-semibold text-ink shadow">+1</span>
          </span>
          <span className="min-w-0 flex-1 leading-tight">
            <span className="block text-[11px] font-medium tracking-wide text-lime uppercase">{t.tag}</span>
            <span className="block text-[15px] whitespace-nowrap font-medium">{t.title}</span>
          </span>
          <span className="hidden min-h-10 shrink-0 items-center gap-1.5 rounded-full bg-lime px-4 text-sm font-medium text-ink transition-colors group-hover:bg-white sm:inline-flex">
            {t.cta}
            <ArrowUpRight aria-hidden strokeWidth={1.75} className="size-4" />
          </span>
          <ArrowUpRight aria-hidden strokeWidth={1.75} className="size-5 shrink-0 text-lime sm:hidden" />
        </a>
        <button
          type="button"
          onClick={close}
          aria-label={t.close}
          className="flex size-9 shrink-0 items-center justify-center rounded-full text-white/60 transition-colors hover:bg-white/10 hover:text-white"
        >
          <X aria-hidden strokeWidth={1.75} className="size-4" />
        </button>
      </div>
    </aside>
  );
}
