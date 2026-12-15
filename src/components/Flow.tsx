"use client";

import { RotateCcw } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Content } from "@/content";

// Demo animada de un sistema funcionando: llega el chat, el pedido se anota
// solo y sale el aviso. Arranca al verse en pantalla y se repite.
const T = { msg1: 1, msg2: 3, link1: 4, rows: 5, stamp: 9, link2: 10, alert1: 11, alert2: 12, end: 17 };

export function Flow({ t }: { t: Content }) {
  const f = t.flow;
  const d = f.demo;
  const box = useRef<HTMLElement>(null);
  const [tick, setTick] = useState(0);
  const [run, setRun] = useState(0);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTick(T.end);
      return;
    }
    let id = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        window.clearInterval(id);
        if (e.isIntersecting) id = window.setInterval(() => setTick((k) => (k >= T.end ? 0 : k + 1)), 600);
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearInterval(id);
    };
  }, [run]);

  const at = (k: number) => tick >= k;
  const show = (k: number) => `transition-all duration-500 ease-out ${at(k) ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`;
  const stepOn = [at(T.msg1), at(T.rows), at(T.alert1)];

  return (
    <section ref={box} id="como-funciona-sistema" className="relative overflow-hidden bg-cream py-20 text-deep md:py-28">
      <div className="relative mx-auto w-full max-w-6xl px-5 md:px-8">
        <div className="grid gap-6 md:grid-cols-2 md:items-end md:gap-14">
          <div>
            <p className="mb-5 font-mono text-xs tracking-[0.16em] text-cobalt uppercase">{f.kicker}</p>
            <h2 className="text-[2.3rem] leading-[1.02] font-extrabold tracking-[-0.04em] text-balance md:text-6xl md:leading-[0.98]">
              {f.title} <span className="font-serif text-[1.08em] font-normal tracking-[-0.01em] text-cobalt italic">{f.highlight}</span>
            </h2>
          </div>
          <p className="max-w-md text-lg leading-relaxed text-deep/75">{f.subtitle}</p>
        </div>

        {/* Pasos arriba, con la línea de progreso */}
        <ol className="mt-12 grid gap-3 md:mt-16 md:grid-cols-3 md:gap-6">
          {f.steps.map((s, i) => (
            <li key={s.title} className={`flex items-center gap-3 transition-opacity duration-500 ${stepOn[i] ? "opacity-100" : "opacity-35"}`}>
              <span className={`flex size-9 shrink-0 items-center justify-center rounded-full font-mono text-sm transition-colors duration-500 ${stepOn[i] ? (i === 2 ? "bg-lime text-deep" : "bg-cobalt text-white") : "border-2 border-deep/20 text-deep/50"}`}>
                0{i + 1}
              </span>
              <span>
                <span className="block text-lg leading-tight font-extrabold tracking-[-0.02em]">{s.title}</span>
                <span className="block text-sm leading-snug text-deep/65">{s.text || s.label}</span>
              </span>
            </li>
          ))}
        </ol>

        <div className="mt-8 grid items-center gap-4 md:grid-cols-[1fr_56px_1fr_56px_1fr] md:gap-0">
          {/* 1. El chat */}
          <div className="mx-auto w-full max-w-[300px] rounded-[2rem] border-[1.5px] border-deep/15 bg-white p-3 shadow-[0_30px_60px_-35px_rgba(15,21,15,0.5)]">
            <div className="flex items-center gap-2.5 border-b border-deep/10 px-2 pt-1 pb-3">
              <span className="relative size-8 overflow-hidden rounded-full">
                <Image src="/personas/tienda.jpg" alt="" fill sizes="32px" className="object-cover object-[60%_30%]" />
              </span>
              <span className="text-sm font-semibold">{d.contact}</span>
              <span className="ml-auto size-2 rounded-full bg-[#25D366]" />
            </div>
            <div className="flex min-h-56 flex-col gap-2.5 px-1 pt-3 pb-1">
              {d.messages.map((m, i) => {
                const k = i ? T.msg2 : T.msg1;
                const typing = tick === k - 1;
                return (
                  <div key={m.text}>
                    {typing ? (
                      <span className="inline-flex gap-1 rounded-2xl rounded-bl-sm bg-cream px-3.5 py-3">
                        {[0, 1, 2].map((j) => (
                          <span key={j} className="size-1.5 animate-bounce rounded-full bg-deep/40" style={{ animationDelay: `${j * 120}ms` }} />
                        ))}
                      </span>
                    ) : null}
                    <p className={`${show(k)} ${typing ? "hidden" : ""} max-w-[88%] rounded-2xl rounded-bl-sm bg-cream px-3.5 py-2.5 text-[15px] leading-snug`}>
                      {m.text}
                      <span className="mt-1 block text-[11px] text-deep/45">{m.time}</span>
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <Link on={at(T.link1)} />

          {/* 2. El pedido se anota solo */}
          <div className="relative mx-auto w-full max-w-[300px] rounded-2xl border-[1.5px] border-deep bg-white p-5 font-mono text-[13px] shadow-[0_30px_60px_-35px_rgba(15,21,15,0.5)]">
            <p className="flex items-center justify-between border-b-[1.5px] border-cobalt pb-2 text-xs tracking-[0.12em] text-cobalt uppercase">
              {d.order}
              <span className={`size-2 rounded-full bg-cobalt ${at(T.rows) && !at(T.stamp) ? "animate-pulse" : ""}`} />
            </p>
            <dl className="mt-2">
              {d.rows.map((r, i) => (
                <div key={r.label} className="flex justify-between gap-3 border-b border-dashed border-deep/20 py-2">
                  <dt className="text-deep/60">{r.label}</dt>
                  <dd className={`${show(T.rows + i)} font-medium ${i === d.rows.length - 1 ? "bg-lime px-1" : ""}`}>{r.value}</dd>
                </div>
              ))}
            </dl>
            <span
              className={`mt-4 inline-block rounded-md border-[3px] border-cobalt px-3 pt-1.5 pb-1 font-sans text-xl font-extrabold tracking-[0.06em] text-cobalt uppercase transition-all duration-300 ${at(T.stamp) ? "-rotate-6 scale-100 opacity-100" : "rotate-0 scale-150 opacity-0"}`}
            >
              {d.stamp}
            </span>
          </div>

          <Link on={at(T.link2)} />

          {/* 3. El aviso */}
          <div className="mx-auto flex min-h-[300px] w-full max-w-[300px] flex-col gap-3 rounded-2xl bg-deep p-5 text-white shadow-[0_30px_60px_-35px_rgba(15,21,15,0.7)]">
            <p className="font-mono text-xs tracking-[0.14em] text-lime uppercase">{f.steps[2].label}</p>
            {d.alerts.map((a, i) => (
              <div key={a.text} className={`${show(i ? T.alert2 : T.alert1)} rounded-xl border border-white/10 bg-white/[0.06] p-3.5`}>
                <p className="flex items-center gap-2 font-mono text-[11px] text-lime">
                  <span className="size-1.5 rounded-full bg-lime" />
                  {a.time}
                </p>
                <p className="mt-1.5 text-[15px] leading-snug">{a.text}</p>
              </div>
            ))}
            <button
              type="button"
              onClick={() => {
                setTick(0);
                setRun((r) => r + 1);
              }}
              className="mt-auto inline-flex min-h-10 items-center gap-2 self-start rounded-full border border-white/20 px-4 text-sm font-medium text-white/80 transition-colors hover:border-lime hover:text-lime"
            >
              <RotateCcw aria-hidden strokeWidth={1.75} className="size-4" />
              {d.replay}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

// Conector entre pasos: una línea punteada cobalto con un punto que la recorre.
function Link({ on }: { on: boolean }) {
  return (
    <span aria-hidden className="relative mx-auto flex h-10 w-0.5 items-center justify-center md:h-0.5 md:w-full">
      <span className="absolute inset-0 border-l-2 border-dashed border-cobalt/40 md:border-t-2 md:border-l-0" />
      <span className={`absolute size-3 rounded-full bg-cobalt shadow-[0_0_0_4px_rgba(70,87,245,0.18)] transition-all duration-700 ease-in-out ${on ? "top-full md:top-auto md:left-full" : "top-0 md:top-auto md:left-0"} -translate-y-1/2 md:-translate-x-1/2 md:translate-y-0`} />
    </span>
  );
}
