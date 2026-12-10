import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProcessPortalDemo } from "@/components/ProcessPortalDemo";
import { SubpageHeader } from "@/components/SubpageHeader";
import { Highlight } from "@/components/Section";
import { isLocale, localePath } from "@/content/config";

export const metadata: Metadata = {
  title: "Demo: portal de procesos para firmas de abogados · clew",
  description: "Así se ve un portal donde los clientes de una firma consultan solos su proceso, explicado en palabras sencillas.",
  robots: { index: false },
};

export default async function DemoProcesosPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang) || lang !== "es") notFound();

  return (
    <>
      <SubpageHeader homeHref={localePath.es} homeAria="inicio" backHref={localePath.es} backLabel="Volver" />
      <main className="mx-auto w-full max-w-4xl px-5 py-14 md:px-8 md:py-20">
        <p className="text-sm font-medium tracking-[0.2em] text-slate uppercase">Demo · datos de ejemplo</p>
        <h1 className="mt-4 text-[2.25rem] leading-[1.1] font-medium tracking-tight text-balance md:text-5xl">
          Que tus clientes dejen de llamar a preguntar <Highlight tone="sand">cómo va su proceso</Highlight>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate">
          Un portal con la marca de la firma: revisa los procesos cada mañana, los explica en palabras sencillas y avisa lo que se movió.
        </p>
        <div className="mt-10">
          <ProcessPortalDemo />
        </div>
        <p className="mt-8 text-sm text-ink/60">Firma, clientes y procesos de esta demo son inventados.</p>
      </main>
    </>
  );
}
