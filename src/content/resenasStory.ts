// Historia del problema para el kit de reseñas: el cliente quedó feliz,
// dijo que sí a la reseña… y nunca la dejó porque no supo dónde.
// Las conversaciones son de ejemplo y se marcan así en pantalla.
import type { Locale } from "./config";

export type ReviewsStoryText = {
  eyebrow: string;
  title: string;
  highlight: string;
  intro: string;
  photoAlt: string;
  photoTag: string;
  example: string;
  you: string;
  before: {
    label: string;
    ask: string;
    reply: string;
    explain: string;
    status: string;
    listing: string;
  };
  after: {
    label: string;
    ask: string;
    link: string;
    reply: string;
    status: string;
    listing: string;
  };
  punch: string;
  punchSub: string;
  compareTitle: string;
  compareSub: string;
  without: { label: string; steps: string[]; result: string; resultLabel: string };
  withKit: { label: string; steps: string[]; result: string; resultLabel: string };
  note: string;
};

export const reviewsStory: Record<Locale, ReviewsStoryText> = {
  es: {
    eyebrow: "Para cualquier negocio que quiera más reseñas",
    title: "Kit gratis para que tus clientes te dejen",
    highlight: "reseñas en Google.",
    intro:
      "Tu cliente quedó feliz, te dijo que sí a la reseña… y nunca supo dónde dejarla. Con este kit le mandas un link que abre directo las 5 estrellas de tu negocio, sea un restaurante, un salón, un taller o una tienda.",
    photoAlt: "Clientes cenando en un restaurante",
    photoTag: "Tu negocio · 3 reseñas en Google",
    example: "Ejemplo",
    you: "Tú",
    before: {
      label: "Así se pierde una reseña",
      ask: "¡Gracias por venir a cenar! 🙏 ¿Nos dejarías una reseña en Google?",
      reply: "¡Claro, todo estuvo delicioso! ¿Dónde la dejo?",
      explain: "Búscanos en Google Maps, le das al nombre, bajas hasta donde dice reseñas y…",
      status: "Visto · nunca la dejó",
      listing: "3 reseñas",
    },
    after: {
      label: "Así se gana con el kit",
      ask: "¡Gracias por venir a cenar! 🙏 Déjanos tu reseña aquí, toma 20 segundos:",
      link: "g.page/r/tu-negocio/review",
      reply: "¡Listo! 5 estrellas, volvemos pronto ⭐",
      status: "Nueva reseña de 5 estrellas",
      listing: "+1 reseña hoy",
    },
    punch: "El problema no es tu trabajo.",
    punchSub: "Es que dejar la reseña es complicado.",
    compareTitle: "La misma clienta feliz, dos resultados distintos",
    compareSub: "La diferencia es un link directo que abre las estrellas de una vez. Eso es lo que te llevas gratis.",
    without: {
      label: "Sin el kit",
      steps: ["Le pides la reseña por WhatsApp", "Tiene que buscarte en Google Maps", "Se le olvida y nunca la deja"],
      resultLabel: "Lo que pasa",
      result: "Reseña perdida",
    },
    withKit: {
      label: "Con el kit",
      steps: ["Escanea tu QR o abre tu link", "Se abren de una vez las 5 estrellas", "La deja en 20 segundos"],
      resultLabel: "Lo que pasa",
      result: "+1 reseña de 5 estrellas",
    },
    note: "Gratis · Listo en 1 minuto · Sin instalar nada",
  },
  en: {
    eyebrow: "For any business that wants more reviews",
    title: "Free kit to get your customers to leave you",
    highlight: "Google reviews.",
    intro:
      "Your customer was happy, said yes to a review… and never found where to leave it. With this kit you send a link that opens your 5 stars directly, whether you run a restaurant, a salon, a shop or a repair service.",
    photoAlt: "Customers having dinner at a restaurant",
    photoTag: "Your business · 3 Google reviews",
    example: "Example",
    you: "You",
    before: {
      label: "How a review gets lost",
      ask: "Thanks for having dinner with us! 🙏 Would you leave us a Google review?",
      reply: "Of course, everything was delicious! Where do I leave it?",
      explain: "Search us on Google Maps, tap our name, scroll down to reviews and…",
      status: "Seen · never left it",
      listing: "3 reviews",
    },
    after: {
      label: "How you win it with the kit",
      ask: "Thanks for having dinner with us! 🙏 Leave us a review here, it takes 20 seconds:",
      link: "g.page/r/your-business/review",
      reply: "Done! 5 stars, see you soon ⭐",
      status: "New 5-star review",
      listing: "+1 review today",
    },
    punch: "Your work isn't the problem.",
    punchSub: "Leaving a review is just complicated.",
    compareTitle: "Same happy customer, two different results",
    compareSub: "The difference is a direct link that opens the stars right away. That's what you get for free.",
    without: {
      label: "Without the kit",
      steps: ["You ask for the review on WhatsApp", "They have to find you on Google Maps", "They forget and never leave it"],
      resultLabel: "What happens",
      result: "Review lost",
    },
    withKit: {
      label: "With the kit",
      steps: ["They scan your QR or open your link", "The 5 stars open right away", "They leave it in 20 seconds"],
      resultLabel: "What happens",
      result: "+1 five-star review",
    },
    note: "Free · Ready in 1 minute · Nothing to install",
  },
};
