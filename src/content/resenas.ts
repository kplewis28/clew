// Herramienta gratis "Kit de reseñas": textos en español e inglés.
// El negocio busca su nombre, deja sus datos y descarga su código QR, un aviso
// para imprimir y el mensaje de WhatsApp para pedir reseñas en Google.
import type { Locale } from "./config";

export const reviewsPath: Record<Locale, string> = { es: "/resenas", en: "/en/resenas" };

export type ReviewsText = {
  seoTitle: string;
  seoDescription: string;
  back: string;
  eyebrow: string;
  title: string;
  highlight: string;
  intro: string;
  steps: string[];
  perks: string[];
  heroCta: string;
  showcase: {
    aria: string;
    initial: string;
    business: string;
    category: string;
    example: string;
    reviewsWord: string;
    now: string;
    ago: (min: number) => string;
    scanTop: string;
    scanBottom: string;
    toast: string;
  };
  promo: {
    kicker: string;
    title: string;
    text: string;
    items: { title: string; text: string }[];
    cta: string;
    note: string;
    demoBusiness: string;
    whatsappPreview: string;
    result: string;
  };
  searchLabel: string;
  searchPlaceholder: string;
  searchButton: string;
  searching: string;
  noResults: string;
  searchError: string;
  pick: string;
  reviewsCount: (n: number) => string;
  manualToggle: string;
  manualLabel: string;
  manualPlaceholder: string;
  manualButton: string;
  manualInvalid: string;
  manualName: string;
  manualHelp: string;
  leadTitle: (business: string) => string;
  leadBody: string;
  leadName: string;
  leadWhatsapp: string;
  leadWhatsappHelp: string;
  leadEmail: string;
  leadType: string;
  leadButton: string;
  leadSending: string;
  leadError: string;
  leadConsent: string;
  privacy: string;
  change: string;
  kitTitle: string;
  kitBody: string;
  signTitle: string;
  signBody: string;
  logoButton: string;
  logoRemove: string;
  colorTitle: string;
  colorHelp: string;
  colorFromLogo: string;
  colorCustom: string;
  download: string;
  print: string;
  qrTitle: string;
  qrBody: string;
  qrDownload: string;
  linkTitle: string;
  copy: string;
  copied: string;
  test: string;
  messageTitle: string;
  messageBody: string;
  message: (business: string, link: string) => string;
  openWhatsapp: string;
  tipsTitle: string;
  tips: string[];
  sign: { kicker: string; title: string; subtitle: string; scan: string; footer: string };
  ctaTitle: string;
  ctaBody: string;
  cta: string;
  ctaMessage: (business: string) => string;
  note: string;
};

export const reviews: Record<Locale, ReviewsText> = {
  es: {
    seoTitle: "Kit gratis para conseguir reseñas en Google | clew",
    seoDescription:
      "Busca tu negocio y descarga gratis tu código QR, un aviso para imprimir y el mensaje de WhatsApp para que tus clientes te dejen reseña en Google en 20 segundos.",
    back: "Volver al inicio",
    eyebrow: "Herramienta gratis",
    title: "Más reseñas en Google,",
    highlight: "sin pedirlas a mano.",
    intro:
      "Tus clientes contentos sí quieren dejarte reseña, pero no saben dónde. Busca tu negocio y llévate gratis un código QR, un aviso listo para imprimir y el mensaje para mandar por WhatsApp. Escanean, ponen las estrellas y listo.",
    steps: ["Busca tu negocio", "Déjanos tus datos", "Descarga tu kit"],
    perks: ["Gratis", "Listo en 1 minuto", "Con los colores de tu marca", "Sin instalar nada"],
    heroCta: "Crear mi kit gratis",
    showcase: {
      aria: "Ejemplo de una ficha de Google a la que le llegan reseñas nuevas de 5 estrellas",
      initial: "T",
      business: "Tu negocio",
      category: "Así se verá en Google",
      example: "Ejemplo",
      reviewsWord: "reseñas",
      now: "Ahora",
      ago: (m) => `Hace ${m} min`,
      scanTop: "Tu cliente escanea",
      scanBottom: "y deja 5 estrellas",
      toast: "Nueva reseña",
    },
    promo: {
      kicker: "Nuevo · Herramienta gratis",
      title: "Tu kit para conseguir reseñas en Google, listo en 1 minuto",
      text: "Escribe el nombre de tu negocio y llévate todo lo que necesitas para que tus clientes te dejen 5 estrellas sin buscar nada.",
      items: [
        { title: "Tu código QR", text: "Abre directo la ventana de reseña de tu negocio." },
        { title: "Un aviso para imprimir", text: "Con tu logo y los colores de tu marca, para la caja o la mesa." },
        { title: "El mensaje para WhatsApp", text: "Listo para mandar después de cada venta o cita." },
      ],
      cta: "Crear mi kit gratis",
      note: "Sin registrarte · Sin instalar nada",
      demoBusiness: "Tu negocio",
      whatsappPreview: "¡Gracias por elegirnos! 😊 Si te gustó, déjanos tu reseña aquí, toma menos de un minuto:",
      result: "+ reseñas de 5 estrellas",
    },
    searchLabel: "¿Cómo se llama tu negocio y en qué ciudad está?",
    searchPlaceholder: "Ej: Salón Aphrodite, Barranquilla",
    searchButton: "Buscar",
    searching: "Buscando en Google…",
    noResults: "No lo encontramos. Prueba con el nombre exacto como sale en Google Maps y la ciudad.",
    searchError: "La búsqueda no está disponible en este momento. Puedes pegar tu link de reseñas abajo.",
    pick: "¿Cuál es el tuyo?",
    reviewsCount: (n) => (n === 1 ? "1 reseña" : `${n} reseñas`),
    manualToggle: "¿Ya tienes tu link para pedir reseñas? Pégalo aquí",
    manualLabel: "Tu link de reseñas de Google",
    manualPlaceholder: "https://g.page/r/…/review",
    manualButton: "Usar este link",
    manualInvalid: "Ese link no parece de Google. Debe empezar por g.page, maps.app.goo.gl o google.com.",
    manualName: "Nombre de tu negocio",
    manualHelp: "Lo encuentras en tu Perfil de Google, en el botón “Pedir reseñas”.",
    leadTitle: (b) => `Listo, encontramos ${b}.`,
    leadBody: "Déjanos tus datos y te mostramos tu kit al instante. Es gratis.",
    leadName: "Tu nombre",
    leadWhatsapp: "Tu WhatsApp",
    leadWhatsappHelp: "Con el indicativo del país, ej: +57 300 123 4567",
    leadEmail: "Tu correo (opcional)",
    leadType: "Tipo de negocio (opcional)",
    leadButton: "Ver mi kit",
    leadSending: "Preparando tu kit…",
    leadError: "Revisa tu nombre y tu WhatsApp e inténtalo otra vez.",
    leadConsent: "Al continuar aceptas que clew te escriba sobre tu kit. Puedes pedirnos que no lo hagamos más en cualquier momento.",
    privacy: "Aviso de privacidad",
    change: "Cambiar de negocio",
    kitTitle: "Tu kit está listo",
    kitBody: "Todo apunta directo a la ventana de reseña de tu negocio en Google. Nadie tiene que buscar nada.",
    signTitle: "1. Aviso para imprimir",
    signBody: "Ponlo en la caja, la mesa o el espejo. Súbele tu logo y queda con los colores de tu marca.",
    logoButton: "Agregar mi logo",
    logoRemove: "Quitar logo",
    colorTitle: "Color de tu marca",
    colorHelp: "Escoge el color de tu negocio o sube tu logo y lo tomamos de ahí.",
    colorFromLogo: "Estos colores salen de tu logo. Escoge el que más te guste.",
    colorCustom: "Escoger otro color",
    download: "Descargar imagen",
    print: "Imprimir",
    qrTitle: "2. Solo el código QR",
    qrBody: "Para tus tarjetas, la factura, el empaque o tus historias de Instagram.",
    qrDownload: "Descargar QR",
    linkTitle: "3. Tu link directo",
    copy: "Copiar",
    copied: "Copiado",
    test: "Probarlo",
    messageTitle: "4. Mensaje para WhatsApp",
    messageBody: "Mándalo después de cada venta o cita. Es el momento en que más reseñas se consiguen.",
    message: (b, l) =>
      `¡Gracias por elegir ${b}! 😊 Si te gustó, nos ayudarías muchísimo dejándonos tu reseña aquí, toma menos de un minuto: ${l}`,
    openWhatsapp: "Abrir en WhatsApp",
    tipsTitle: "Para que funcione",
    tips: [
      "Pide la reseña justo al terminar, cuando el cliente está contento.",
      "Contesta cada reseña, buena o mala. Google lo tiene en cuenta.",
      "No ofrezcas descuentos a cambio: Google lo prohíbe y puede borrarlas.",
    ],
    sign: {
      kicker: "¿Te gustó?",
      title: "Déjanos tu reseña",
      subtitle: "Nos ayuda muchísimo y te toma 20 segundos",
      scan: "Escanea con la cámara de tu celular",
      footer: "hecho con clew · heyclew.com",
    },
    ctaTitle: "¿Y cuando te encuentren en Google?",
    ctaBody:
      "Las reseñas hacen que te elijan. Lo siguiente es que lleguen a una página que les deje pedir, reservar o cotizar sin esperar tu respuesta.",
    cta: "Hablemos por WhatsApp",
    ctaMessage: (b) => `Hola, descargué el kit de reseñas para ${b} y quiero saber cómo sería una página para mi negocio.`,
    note: "El kit funciona con cualquier negocio que ya aparezca en Google Maps. Si el tuyo todavía no aparece, también te ayudamos con eso.",
  },
  en: {
    seoTitle: "Free kit to get more Google reviews | clew",
    seoDescription:
      "Find your business and download a free QR code, a ready-to-print sign and a WhatsApp message so customers can leave you a Google review in 20 seconds.",
    back: "Back to home",
    eyebrow: "Free tool",
    title: "More Google reviews,",
    highlight: "without chasing them.",
    intro:
      "Happy customers do want to review you, they just don't know where. Find your business and get a free QR code, a ready-to-print sign and a WhatsApp message. They scan, tap the stars, done.",
    steps: ["Find your business", "Leave your details", "Download your kit"],
    perks: ["Free", "Ready in 1 minute", "In your brand colors", "Nothing to install"],
    heroCta: "Create my free kit",
    showcase: {
      aria: "Example of a Google business listing receiving new 5-star reviews",
      initial: "Y",
      business: "Your business",
      category: "How it will look on Google",
      example: "Example",
      reviewsWord: "reviews",
      now: "Just now",
      ago: (m) => `${m} min ago`,
      scanTop: "Your customer scans",
      scanBottom: "and leaves 5 stars",
      toast: "New review",
    },
    promo: {
      kicker: "New · Free tool",
      title: "Your kit to get more Google reviews, ready in 1 minute",
      text: "Type your business name and get everything you need so customers can leave you 5 stars without searching for anything.",
      items: [
        { title: "Your QR code", text: "Opens your business's review window directly." },
        { title: "A printable sign", text: "With your logo and brand colors, for the register or the table." },
        { title: "The WhatsApp message", text: "Ready to send after every sale or appointment." },
      ],
      cta: "Create my free kit",
      note: "No sign-up · Nothing to install",
      demoBusiness: "Your business",
      whatsappPreview: "Thanks for choosing us! 😊 If you were happy, leave us a quick review here, it takes less than a minute:",
      result: "+ 5-star reviews",
    },
    searchLabel: "What's your business called and what city is it in?",
    searchPlaceholder: "E.g. Lopez Painters, Houston",
    searchButton: "Search",
    searching: "Searching Google…",
    noResults: "We couldn't find it. Try the exact name as it shows on Google Maps, plus the city.",
    searchError: "Search isn't available right now. You can paste your review link below.",
    pick: "Which one is yours?",
    reviewsCount: (n) => (n === 1 ? "1 review" : `${n} reviews`),
    manualToggle: "Already have your review link? Paste it here",
    manualLabel: "Your Google review link",
    manualPlaceholder: "https://g.page/r/…/review",
    manualButton: "Use this link",
    manualInvalid: "That doesn't look like a Google link. It should start with g.page, maps.app.goo.gl or google.com.",
    manualName: "Business name",
    manualHelp: "You'll find it in your Google Business Profile, under “Ask for reviews”.",
    leadTitle: (b) => `Great, we found ${b}.`,
    leadBody: "Leave your details and we'll show you your kit right away. It's free.",
    leadName: "Your name",
    leadWhatsapp: "Your WhatsApp",
    leadWhatsappHelp: "Include the country code, e.g. +1 713 555 0100",
    leadEmail: "Your email (optional)",
    leadType: "Type of business (optional)",
    leadButton: "Show my kit",
    leadSending: "Getting your kit ready…",
    leadError: "Check your name and WhatsApp number and try again.",
    leadConsent: "By continuing you agree that clew may contact you about your kit. You can ask us to stop at any time.",
    privacy: "Privacy notice",
    change: "Change business",
    kitTitle: "Your kit is ready",
    kitBody: "Everything opens your business's Google review window directly. Nobody has to search for anything.",
    signTitle: "1. Printable sign",
    signBody: "Put it at the register, on the table or by the mirror. Upload your logo and it takes your brand colors.",
    logoButton: "Add my logo",
    logoRemove: "Remove logo",
    colorTitle: "Your brand color",
    colorHelp: "Pick your business color, or upload your logo and we'll take it from there.",
    colorFromLogo: "These colors come from your logo. Pick the one you like best.",
    colorCustom: "Pick another color",
    download: "Download image",
    print: "Print",
    qrTitle: "2. Just the QR code",
    qrBody: "For business cards, invoices, packaging or your Instagram stories.",
    qrDownload: "Download QR",
    linkTitle: "3. Your direct link",
    copy: "Copy",
    copied: "Copied",
    test: "Try it",
    messageTitle: "4. WhatsApp message",
    messageBody: "Send it after every sale or appointment. That's when you get the most reviews.",
    message: (b, l) =>
      `Thanks for choosing ${b}! 😊 If you were happy with us, it would mean a lot if you left us a quick review here, it takes less than a minute: ${l}`,
    openWhatsapp: "Open in WhatsApp",
    tipsTitle: "To make it work",
    tips: [
      "Ask right when the job is done, while the customer is happy.",
      "Reply to every review, good or bad. Google notices.",
      "Don't offer discounts in exchange: Google forbids it and may remove them.",
    ],
    sign: {
      kicker: "Happy with us?",
      title: "Leave us a review",
      subtitle: "It helps us a lot and takes 20 seconds",
      scan: "Scan with your phone camera",
      footer: "made with clew · heyclew.com",
    },
    ctaTitle: "And once they find you on Google?",
    ctaBody:
      "Reviews get you chosen. Next is sending people to a page where they can request, book or get a quote without waiting for your reply.",
    cta: "Chat with us on WhatsApp",
    ctaMessage: (b) => `Hi, I downloaded the review kit for ${b} and I'd like to know what a website for my business would look like.`,
    note: "The kit works for any business that already shows up on Google Maps. If yours doesn't yet, we can help with that too.",
  },
};
