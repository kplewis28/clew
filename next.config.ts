import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

// Política de seguridad sin nonces para que las páginas sigan siendo estáticas
// (ver node_modules/next/dist/docs/01-app/02-guides/content-security-policy.md).
// La página no carga nada de terceros: WhatsApp, Instagram y TikTok son enlaces.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

// El español es el idioma principal y vive en "/" (servido desde app/[lang] con
// lang = "es"); el inglés vive en "/en". "/es" redirige a "/" para no duplicar.
const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
  images: {
    // 65 para la foto del hero (más liviana), 75 para el resto.
    qualities: [65, 75],
  },
  async redirects() {
    return [
      { source: "/es", destination: "/", permanent: true },
      { source: "/es/privacidad", destination: "/privacidad", permanent: true },
      { source: "/es/calculadora", destination: "/calculadora", permanent: true },
      // Revisión y kit de reseñas gratis ocultos (dic 2026: ya no ofrecemos cosas gratis).
      // El código de esas páginas sigue en el repo; para volver a mostrarlas, quita estas 3 líneas.
      { source: "/:page(revisar|resenas)", destination: "/", permanent: false },
      { source: "/es/:page(revisar|resenas)", destination: "/", permanent: false },
      { source: "/en/:page(revisar|resenas)", destination: "/en", permanent: false },
      { source: "/es/demo-procesos", destination: "/demo-procesos", permanent: true },
      { source: "/es/:service(paginas-web|sistemas-a-medida|perfil-de-google)", destination: "/:service", permanent: true },
      { source: "/es/guias", destination: "/guias", permanent: true },
      { source: "/es/guias/:slug", destination: "/guias/:slug", permanent: true },
      { source: "/en/guias", destination: "/en/guides", permanent: true },
      { source: "/en/guias/:slug", destination: "/en/guides/:slug", permanent: true },
    ];
  },
  async rewrites() {
    return [
      { source: "/", destination: "/es" },
      { source: "/privacidad", destination: "/es/privacidad" },
      { source: "/calculadora", destination: "/es/calculadora" },
      { source: "/demo-procesos", destination: "/es/demo-procesos" },
      { source: "/:service(paginas-web|sistemas-a-medida|perfil-de-google)", destination: "/es/:service" },
      { source: "/guias", destination: "/es/guias" },
      { source: "/guias/:slug", destination: "/es/guias/:slug" },
      { source: "/en/guides", destination: "/en/guias" },
      { source: "/en/guides/:slug", destination: "/en/guias/:slug" },
    ];
  },
};

export default nextConfig;
