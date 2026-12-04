"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import QRCode from "qrcode";
import { ArrowUpRight, Check, Copy, Download, ImagePlus, MapPin, Printer, Search, Star, X } from "lucide-react";
import type { PlaceOption } from "@/app/api/resenas/buscar/route";
import { privacyPath, whatsappUrl, type Locale } from "@/content/config";
import { reviews } from "@/content/resenas";

type Business = { name: string; reviewUrl: string; placeId?: string };
type Step = "find" | "lead" | "kit";

// Colores para elegir si el negocio no sube logo (el primero es el de clew).
const PRESETS = ["#dfff6a", "#0f150f", "#1d4ed8", "#be123c", "#c2410c", "#0f766e", "#7c3aed", "#db2777"];

const W = 1240;
const H = 1754;
const FONT = "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Helvetica, Arial, sans-serif";

// Links de reseña aceptados cuando la persona pega el suyo.
const GOOGLE_HOSTS = /(^|\.)(g\.page|maps\.app\.goo\.gl|goo\.gl|google\.[a-z.]+)$/i;
function cleanReviewLink(raw: string): string | null {
  try {
    const u = new URL(/^https?:\/\//i.test(raw.trim()) ? raw.trim() : `https://${raw.trim()}`);
    return u.protocol === "https:" && GOOGLE_HOSTS.test(u.hostname) ? u.toString() : null;
  } catch {
    return null;
  }
}

function fitFont(ctx: CanvasRenderingContext2D, text: string, weight: number, size: number, max: number) {
  let s = size;
  do {
    ctx.font = `${weight} ${s}px ${FONT}`;
    s -= 2;
  } while (ctx.measureText(text).width > max && s > 20);
}

function star(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    ctx.lineTo(cx + rad * Math.cos(a), cy + rad * Math.sin(a));
  }
  ctx.closePath();
  ctx.fill();
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

// Color de texto que se lee bien sobre un fondo dado.
function luminance(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const x = v / 255;
    return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
const onColor = (hex: string) => (luminance(hex) > 0.4 ? "#0a0a0a" : "#ffffff");

// Saca hasta 4 colores de marca del logo (ignora blancos, negros, grises y transparencias).
function brandColors(img: HTMLImageElement): string[] {
  const size = 64;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d");
  if (!ctx) return [];
  ctx.drawImage(img, 0, 0, size, size);
  const data = ctx.getImageData(0, 0, size, size).data;
  const buckets = new Map<string, { n: number; r: number; g: number; b: number }>();
  for (let i = 0; i < data.length; i += 4) {
    const [r, g, b, a] = [data[i], data[i + 1], data[i + 2], data[i + 3]];
    if (a < 200) continue;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    if (max < 35 || min > 225 || max - min < 28) continue;
    const key = `${r >> 5}-${g >> 5}-${b >> 5}`;
    const e = buckets.get(key) ?? { n: 0, r: 0, g: 0, b: 0 };
    buckets.set(key, { n: e.n + 1, r: e.r + r, g: e.g + g, b: e.b + b });
  }
  return [...buckets.values()]
    .sort((x, y) => y.n - x.n)
    .slice(0, 4)
    .map((e) => "#" + [e.r, e.g, e.b].map((v) => Math.round(v / e.n).toString(16).padStart(2, "0")).join(""));
}

// Dibuja el aviso para imprimir (tamaño media carta / A5 a ~150 dpi) con el color del negocio.
async function drawSign(
  canvas: HTMLCanvasElement,
  business: Business,
  logo: HTMLImageElement | null,
  accent: string,
  copy: (typeof reviews)["es"]["sign"],
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  canvas.width = W;
  canvas.height = H;
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, W, H);
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";

  // Franja superior con el color de la marca: logo (sobre tarjeta blanca) o nombre.
  const band = 340;
  ctx.fillStyle = accent;
  ctx.fillRect(0, 0, W, band);
  if (logo) {
    const box = { w: 560, h: 200 };
    const k = Math.min(box.w / logo.width, box.h / logo.height);
    const w = logo.width * k;
    const h = logo.height * k;
    ctx.fillStyle = "#ffffff";
    roundRect(ctx, (W - w) / 2 - 40, (band - h) / 2 - 30, w + 80, h + 60, 32);
    ctx.drawImage(logo, (W - w) / 2, (band - h) / 2, w, h);
  } else {
    ctx.fillStyle = onColor(accent);
    fitFont(ctx, business.name, 700, 84, W - 180);
    ctx.fillText(business.name, W / 2, band / 2 + 28);
  }

  ctx.fillStyle = "#2a342a";
  ctx.font = `500 50px ${FONT}`;
  ctx.fillText(copy.kicker, W / 2, 470);

  ctx.fillStyle = "#0a0a0a";
  fitFont(ctx, copy.title, 800, 108, W - 160);
  ctx.fillText(copy.title, W / 2, 585);

  ctx.fillStyle = "#fbbc04";
  for (let i = 0; i < 5; i++) star(ctx, W / 2 + (i - 2) * 92, 670, 36);

  ctx.fillStyle = "#2a342a";
  fitFont(ctx, copy.subtitle, 400, 38, W - 200);
  ctx.fillText(copy.subtitle, W / 2, 770);

  // Código QR sobre un marco del color de la marca.
  const qrSize = 580;
  const frame = qrSize + 110;
  const fx = (W - frame) / 2;
  const fy = 820;
  ctx.fillStyle = accent;
  roundRect(ctx, fx, fy, frame, frame, 52);
  ctx.fillStyle = "#ffffff";
  roundRect(ctx, fx + 26, fy + 26, frame - 52, frame - 52, 34);
  const qr = document.createElement("canvas");
  await QRCode.toCanvas(qr, business.reviewUrl, {
    width: qrSize,
    margin: 0,
    errorCorrectionLevel: "M",
    color: { dark: "#0a0a0a", light: "#ffffff" },
  });
  ctx.drawImage(qr, (W - qrSize) / 2, fy + 55, qrSize, qrSize);

  ctx.fillStyle = "#0a0a0a";
  ctx.font = `600 40px ${FONT}`;
  ctx.fillText(copy.scan, W / 2, fy + frame + 85);

  if (logo) {
    ctx.fillStyle = "#2a342a";
    fitFont(ctx, business.name, 500, 32, W - 200);
    ctx.fillText(business.name, W / 2, H - 110);
  }
  ctx.fillStyle = "rgba(10,10,10,0.45)";
  ctx.font = `400 26px ${FONT}`;
  ctx.fillText(copy.footer, W / 2, H - 55);
}

const slug = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 40) || "negocio";

function download(href: string, name: string) {
  const a = document.createElement("a");
  a.href = href;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

const input =
  "w-full rounded-2xl border border-ink/15 bg-white px-5 py-4 text-base text-ink outline-none placeholder:text-ink/35 focus:border-ink/50";
const primary =
  "inline-flex items-center justify-center gap-2 rounded-full bg-lime px-6 py-4 font-medium text-ink transition hover:brightness-95 disabled:opacity-60";
const ghost =
  "inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 bg-white px-5 py-3 text-sm font-medium text-ink transition hover:border-ink/40";

export function ReviewKit({ lang }: { lang: Locale }) {
  const t = reviews[lang];
  const [step, setStep] = useState<Step>("find");
  const [query, setQuery] = useState("");
  const [searching, setSearching] = useState(false);
  const [results, setResults] = useState<PlaceOption[] | null>(null);
  const [searchMsg, setSearchMsg] = useState("");
  const [manualOpen, setManualOpen] = useState(false);
  const [manualLink, setManualLink] = useState("");
  const [manualName, setManualName] = useState("");
  const [manualMsg, setManualMsg] = useState("");
  const [business, setBusiness] = useState<Business | null>(null);
  const [lead, setLead] = useState({ name: "", whatsapp: "", email: "", type: "" });
  const [sending, setSending] = useState(false);
  const [leadMsg, setLeadMsg] = useState("");

  const top = () => window.scrollTo({ top: 0, behavior: "smooth" });

  async function search(e: React.FormEvent) {
    e.preventDefault();
    if (query.trim().length < 3) return;
    setSearching(true);
    setSearchMsg("");
    setResults(null);
    try {
      const res = await fetch("/api/resenas/buscar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query, lang }),
      });
      const data = await res.json();
      if (!res.ok) {
        setSearchMsg(t.searchError);
        setManualOpen(true);
      } else if (!data.places?.length) {
        setSearchMsg(t.noResults);
      } else {
        setResults(data.places);
      }
    } catch {
      setSearchMsg(t.searchError);
      setManualOpen(true);
    } finally {
      setSearching(false);
    }
  }

  function choose(b: Business) {
    setBusiness(b);
    setStep("lead");
    top();
  }

  function useManual(e: React.FormEvent) {
    e.preventDefault();
    const link = cleanReviewLink(manualLink);
    if (!link || manualName.trim().length < 2) {
      setManualMsg(t.manualInvalid);
      return;
    }
    choose({ name: manualName.trim(), reviewUrl: link });
  }

  async function sendLead(e: React.FormEvent) {
    e.preventDefault();
    if (!business) return;
    setSending(true);
    setLeadMsg("");
    try {
      const res = await fetch("/api/resenas/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...lead, business: business.name, placeId: business.placeId, reviewUrl: business.reviewUrl, lang }),
      });
      if (res.status === 400) {
        setLeadMsg(t.leadError);
        return;
      }
      setStep("kit");
      top();
    } catch {
      // Si el guardado falla por red, igual le entregamos el kit.
      setStep("kit");
      top();
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="max-w-4xl">
      <ol className="mb-8 flex flex-wrap gap-2 text-sm">
        {t.steps.map((s, i) => {
          const current = ["find", "lead", "kit"].indexOf(step);
          return (
            <li
              key={s}
              className={`flex items-center gap-2 rounded-full px-4 py-2 ${i === current ? "bg-ink text-white" : i < current ? "bg-lime text-ink" : "bg-ink/5 text-ink/50"}`}
            >
              {i < current ? <Check aria-hidden className="size-4" /> : <span className="font-medium">{i + 1}</span>}
              {s}
            </li>
          );
        })}
      </ol>

      {step === "find" && (
        <div className="rounded-[2rem] bg-paper p-6 md:p-10">
          <form onSubmit={search}>
            <label htmlFor="rk-q" className="block text-lg font-medium">
              {t.searchLabel}
            </label>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <input
                id="rk-q"
                className={input}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                autoComplete="organization"
                maxLength={120}
              />
              <button type="submit" className={primary} disabled={searching}>
                <Search aria-hidden className="size-5" />
                {searching ? t.searching : t.searchButton}
              </button>
            </div>
          </form>

          {searchMsg && <p className="mt-4 text-ink/70" aria-live="polite">{searchMsg}</p>}

          {results && (
            <div className="mt-8" aria-live="polite">
              <p className="font-medium">{t.pick}</p>
              <ul className="mt-3 space-y-3">
                {results.map((p) => (
                  <li key={p.id}>
                    <button
                      type="button"
                      onClick={() => choose({ name: p.name, reviewUrl: p.reviewUrl, placeId: p.id })}
                      className="flex w-full items-start gap-4 rounded-2xl border border-ink/10 bg-white p-4 text-left transition hover:border-ink/40"
                    >
                      <MapPin aria-hidden className="mt-0.5 size-5 shrink-0 text-ink/50" />
                      <span className="min-w-0 flex-1">
                        <span className="block font-medium">{p.name}</span>
                        <span className="block truncate text-sm text-ink/60">{p.address}</span>
                      </span>
                      <span className="shrink-0 text-right text-sm text-ink/60">
                        {p.rating !== null && (
                          <span className="flex items-center justify-end gap-1 font-medium text-ink">
                            <Star aria-hidden className="size-4 fill-[#fbbc04] text-[#fbbc04]" />
                            {p.rating.toFixed(1)}
                          </span>
                        )}
                        {p.rating !== null && t.reviewsCount(p.reviews)}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-8 border-t border-ink/10 pt-6">
            <button type="button" className="text-sm font-medium underline underline-offset-4" onClick={() => setManualOpen((v) => !v)}>
              {t.manualToggle}
            </button>
            {manualOpen && (
              <form onSubmit={useManual} className="mt-4 grid gap-3">
                <input
                  className={input}
                  value={manualName}
                  onChange={(e) => setManualName(e.target.value)}
                  placeholder={t.manualName}
                  aria-label={t.manualName}
                  maxLength={80}
                />
                <input
                  className={input}
                  value={manualLink}
                  onChange={(e) => setManualLink(e.target.value)}
                  placeholder={t.manualPlaceholder}
                  aria-label={t.manualLabel}
                  inputMode="url"
                />
                <p className="text-sm text-ink/60">{t.manualHelp}</p>
                {manualMsg && <p className="text-sm text-[#9b1c13]">{manualMsg}</p>}
                <button type="submit" className={`${primary} sm:w-fit`}>
                  {t.manualButton}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {step === "lead" && business && (
        <div className="rounded-[2rem] bg-paper p-6 md:p-10">
          <h2 className="text-2xl font-medium tracking-tight md:text-3xl">{t.leadTitle(business.name)}</h2>
          <p className="mt-2 text-ink/70">{t.leadBody}</p>
          <form onSubmit={sendLead} className="mt-6 grid gap-3 md:grid-cols-2">
            <input
              className={input}
              required
              value={lead.name}
              onChange={(e) => setLead({ ...lead, name: e.target.value })}
              placeholder={t.leadName}
              aria-label={t.leadName}
              autoComplete="name"
              maxLength={80}
            />
            <div>
              <input
                className={input}
                required
                value={lead.whatsapp}
                onChange={(e) => setLead({ ...lead, whatsapp: e.target.value })}
                placeholder={t.leadWhatsapp}
                aria-label={t.leadWhatsapp}
                autoComplete="tel"
                inputMode="tel"
                maxLength={30}
              />
              <p className="mt-1 pl-2 text-xs text-ink/50">{t.leadWhatsappHelp}</p>
            </div>
            <input
              className={input}
              type="email"
              value={lead.email}
              onChange={(e) => setLead({ ...lead, email: e.target.value })}
              placeholder={t.leadEmail}
              aria-label={t.leadEmail}
              autoComplete="email"
              maxLength={120}
            />
            <input
              className={input}
              value={lead.type}
              onChange={(e) => setLead({ ...lead, type: e.target.value })}
              placeholder={t.leadType}
              aria-label={t.leadType}
              maxLength={80}
            />
            {leadMsg && <p className="text-sm text-[#9b1c13] md:col-span-2">{leadMsg}</p>}
            <div className="flex flex-wrap items-center gap-4 md:col-span-2">
              <button type="submit" className={primary} disabled={sending}>
                {sending ? t.leadSending : t.leadButton}
              </button>
              <button type="button" className="text-sm underline underline-offset-4" onClick={() => setStep("find")}>
                {t.change}
              </button>
            </div>
            <p className="text-xs leading-relaxed text-ink/50 md:col-span-2">
              {t.leadConsent}{" "}
              <a href={privacyPath[lang]} className="underline underline-offset-2">
                {t.privacy}
              </a>
            </p>
          </form>
        </div>
      )}

      {step === "kit" && business && <Kit lang={lang} business={business} onChange={() => setStep("find")} />}
    </div>
  );
}

function Kit({ lang, business, onChange }: { lang: Locale; business: Business; onChange: () => void }) {
  const t = reviews[lang];
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const [logo, setLogo] = useState<HTMLImageElement | null>(null);
  const [accent, setAccent] = useState(PRESETS[0]);
  const [fromLogo, setFromLogo] = useState<string[]>([]);
  const [signUrl, setSignUrl] = useState("");
  const [qrUrl, setQrUrl] = useState("");
  const [copied, setCopied] = useState<"" | "link" | "msg">("");
  const message = t.message(business.name, business.reviewUrl);
  const name = slug(business.name);

  const render = useCallback(async () => {
    if (!canvasRef.current) return;
    await drawSign(canvasRef.current, business, logo, accent, t.sign);
    setSignUrl(canvasRef.current.toDataURL("image/png"));
  }, [business, logo, accent, t.sign]);

  useEffect(() => {
    render();
  }, [render]);

  useEffect(() => {
    QRCode.toDataURL(business.reviewUrl, { width: 1024, margin: 2, errorCorrectionLevel: "M" }).then(setQrUrl);
  }, [business.reviewUrl]);

  function pickLogo(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        setLogo(img);
        const colors = brandColors(img);
        setFromLogo(colors);
        if (colors[0]) setAccent(colors[0]);
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  }

  async function copy(text: string, which: "link" | "msg") {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(which);
      setTimeout(() => setCopied(""), 1800);
    } catch {
      /* el navegador no dejó copiar */
    }
  }

  return (
    <div className="space-y-6" aria-live="polite">
      <style>{`@media print{body *{visibility:hidden!important}#rk-print,#rk-print *{visibility:visible!important}#rk-print{position:fixed;inset:0;display:flex!important;align-items:center;justify-content:center;background:#fff}#rk-print img{max-width:100%;max-height:100vh}@page{margin:0}}`}</style>
      <div id="rk-print" className="hidden">
        {signUrl && <img src={signUrl} alt="" />}
      </div>

      <div className="rounded-[2rem] bg-deep p-7 text-white md:p-10">
        <p className="text-sm font-medium tracking-[0.2em] text-lime uppercase">{business.name}</p>
        <h2 className="mt-3 text-3xl font-medium tracking-tight md:text-4xl">{t.kitTitle}</h2>
        <p className="mt-3 max-w-2xl text-white/70">{t.kitBody}</p>
        <button type="button" onClick={onChange} className="mt-4 text-sm text-white/60 underline underline-offset-4">
          {t.change}
        </button>
      </div>

      <section className="grid gap-6 rounded-[2rem] bg-paper p-6 md:grid-cols-[minmax(0,320px)_1fr] md:p-10">
        <div className="overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-sm">
          <canvas ref={canvasRef} className="block h-auto w-full" aria-label={t.signTitle} />
        </div>
        <div>
          <h3 className="text-xl font-medium">{t.signTitle}</h3>
          <p className="mt-2 text-ink/70">{t.signBody}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" className={primary} onClick={() => signUrl && download(signUrl, `aviso-resenas-${name}.png`)}>
              <Download aria-hidden className="size-5" />
              {t.download}
            </button>
            <button type="button" className={ghost} onClick={() => window.print()}>
              <Printer aria-hidden className="size-4" />
              {t.print}
            </button>
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={pickLogo} />
            <button type="button" className={ghost} onClick={() => fileRef.current?.click()}>
              <ImagePlus aria-hidden className="size-4" />
              {t.logoButton}
            </button>
            {logo && (
              <button
                type="button"
                className={ghost}
                onClick={() => {
                  setLogo(null);
                  setFromLogo([]);
                }}
              >
                <X aria-hidden className="size-4" />
                {t.logoRemove}
              </button>
            )}
          </div>
          <div className="mt-6">
            <p className="text-sm font-medium">{t.colorTitle}</p>
            <p className="mt-1 text-sm text-ink/60">{fromLogo.length ? t.colorFromLogo : t.colorHelp}</p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {[...fromLogo, ...PRESETS.filter((c) => !fromLogo.includes(c))].slice(0, 9).map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-label={c}
                  aria-pressed={accent === c}
                  onClick={() => setAccent(c)}
                  className={`size-9 rounded-full border border-ink/15 transition ${accent === c ? "ring-2 ring-ink ring-offset-2" : ""}`}
                  style={{ background: c }}
                />
              ))}
              <label className="relative inline-flex size-9 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-dashed border-ink/30 text-lg text-ink/60">
                +
                <input
                  type="color"
                  value={accent}
                  onChange={(e) => setAccent(e.target.value)}
                  className="absolute inset-0 cursor-pointer opacity-0"
                  aria-label={t.colorCustom}
                />
              </label>
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-[2rem] bg-paper p-6 md:p-8">
          <h3 className="text-xl font-medium">{t.qrTitle}</h3>
          <p className="mt-2 text-ink/70">{t.qrBody}</p>
          {qrUrl && <img src={qrUrl} alt="" className="mt-5 size-40 rounded-xl bg-white p-2" />}
          <button type="button" className={`${ghost} mt-5`} onClick={() => qrUrl && download(qrUrl, `qr-resenas-${name}.png`)}>
            <Download aria-hidden className="size-4" />
            {t.qrDownload}
          </button>
        </section>

        <section className="rounded-[2rem] bg-paper p-6 md:p-8">
          <h3 className="text-xl font-medium">{t.linkTitle}</h3>
          <p className="mt-4 rounded-2xl bg-white p-4 text-sm break-all text-ink/70">{business.reviewUrl}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <button type="button" className={ghost} onClick={() => copy(business.reviewUrl, "link")}>
              {copied === "link" ? <Check aria-hidden className="size-4" /> : <Copy aria-hidden className="size-4" />}
              {copied === "link" ? t.copied : t.copy}
            </button>
            <a href={business.reviewUrl} target="_blank" rel="noopener noreferrer" className={ghost}>
              <ArrowUpRight aria-hidden className="size-4" />
              {t.test}
            </a>
          </div>
        </section>
      </div>

      <section className="rounded-[2rem] bg-paper p-6 md:p-8">
        <h3 className="text-xl font-medium">{t.messageTitle}</h3>
        <p className="mt-2 text-ink/70">{t.messageBody}</p>
        <p className="mt-4 rounded-2xl bg-white p-5 leading-relaxed">{message}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <button type="button" className={ghost} onClick={() => copy(message, "msg")}>
            {copied === "msg" ? <Check aria-hidden className="size-4" /> : <Copy aria-hidden className="size-4" />}
            {copied === "msg" ? t.copied : t.copy}
          </button>
          <a href={`https://wa.me/?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" className={ghost}>
            <ArrowUpRight aria-hidden className="size-4" />
            {t.openWhatsapp}
          </a>
        </div>
      </section>

      <section className="rounded-[2rem] border border-ink/10 p-6 md:p-8">
        <h3 className="text-xl font-medium">{t.tipsTitle}</h3>
        <ul className="mt-4 space-y-3">
          {t.tips.map((tip) => (
            <li key={tip} className="flex gap-3 text-ink/80">
              <Check aria-hidden className="mt-1 size-4 shrink-0" />
              {tip}
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-[2rem] bg-lime p-7 md:p-10">
        <h3 className="text-2xl font-medium tracking-tight md:text-3xl">{t.ctaTitle}</h3>
        <p className="mt-3 max-w-2xl text-ink/75">{t.ctaBody}</p>
        <a
          href={whatsappUrl(t.ctaMessage(business.name))}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-4 font-medium text-white"
        >
          {t.cta}
          <ArrowUpRight aria-hidden className="size-5" />
        </a>
      </section>
    </div>
  );
}
