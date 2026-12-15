import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Instrument_Serif, Inter } from "next/font/google";
import { notFound } from "next/navigation";
import { dictionaries } from "@/content";
import {
  brand,
  htmlLang,
  isLocale,
  localePath,
  locales,
  ogLocale,
  siteUrl,
} from "@/content/config";
import "../globals.css";

// Inter hace las veces de Neue Haas Grotesk (la tipografía de marca es de pago).
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

// Acentos de la marca nueva: cursiva editorial y mono técnica para rótulos.
const serif = Instrument_Serif({ variable: "--font-serif", subsets: ["latin"], weight: "400", style: ["italic"], display: "swap" });
const mono = IBM_Plex_Mono({ variable: "--font-mono", subsets: ["latin"], weight: ["400", "500"], display: "swap" });

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { seo } = dictionaries[lang];

  return {
    metadataBase: new URL(siteUrl),
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    authors: [{ name: "Cindy Lewis" }],
    alternates: {
      canonical: localePath[lang],
      languages: {
        "es-CO": localePath.es,
        en: localePath.en,
        "x-default": localePath.es,
      },
    },
    openGraph: {
      type: "website",
      locale: ogLocale[lang],
      url: localePath[lang],
      siteName: brand.name,
      title: seo.title,
      description: seo.description,
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#0f150f",
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <html lang={htmlLang[lang]} className={`${inter.variable} ${serif.variable} ${mono.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script
          // Decide antes de pintar si se muestra la intro (solo la primera vez por visita, solo en el inicio)
          dangerouslySetInnerHTML={{
            __html: `try{var p=location.pathname;if(/^\\/(es|en)?\\/?$/.test(p)&&!sessionStorage.getItem("clew-intro")&&!matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.classList.add("intro-on");sessionStorage.setItem("clew-intro","1")}}catch(e){}`,
          }}
        />
      </head>
      <body className="font-sans">
        <noscript>
          <style>{`.reveal{opacity:1;transform:none}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
