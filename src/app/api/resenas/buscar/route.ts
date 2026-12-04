// Busca un negocio en Google (Places API, versión nueva) y devuelve hasta 5 opciones
// con el link directo para dejarle reseña. La clave vive solo en el servidor:
// GOOGLE_PLACES_API_KEY en las variables de entorno de Vercel.
export const maxDuration = 15;

export type PlaceOption = {
  id: string;
  name: string;
  address: string;
  rating: number | null;
  reviews: number;
  reviewUrl: string;
};

type GooglePlace = {
  id?: string;
  displayName?: { text?: string };
  formattedAddress?: string;
  rating?: number;
  userRatingCount?: number;
};

const reviewUrlFor = (placeId: string) =>
  `https://search.google.com/local/writereview?placeid=${encodeURIComponent(placeId)}`;

export async function POST(request: Request) {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  if (!key) return Response.json({ error: "unavailable" }, { status: 503 });

  let body: { query?: unknown; lang?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "invalid" }, { status: 400 });
  }
  const query = typeof body.query === "string" ? body.query.trim().slice(0, 120) : "";
  if (query.length < 3) return Response.json({ error: "invalid" }, { status: 400 });
  const languageCode = body.lang === "en" ? "en" : "es";

  let res: Response;
  try {
    res = await fetch("https://places.googleapis.com/v1/places:searchText", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": key,
        // Solo nombre y dirección: pedir calificación o número de reseñas sube la
        // búsqueda a una tarifa más cara de Google.
        "X-Goog-FieldMask": "places.id,places.displayName,places.formattedAddress",
      },
      body: JSON.stringify({ textQuery: query, languageCode, maxResultCount: 5 }),
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });
  } catch {
    return Response.json({ error: "unavailable" }, { status: 502 });
  }
  if (!res.ok) return Response.json({ error: "unavailable" }, { status: 502 });

  const data = (await res.json()) as { places?: GooglePlace[] };
  const places: PlaceOption[] = (data.places ?? [])
    .filter((p): p is GooglePlace & { id: string } => typeof p.id === "string")
    .map((p) => ({
      id: p.id,
      name: p.displayName?.text ?? "",
      address: p.formattedAddress ?? "",
      rating: typeof p.rating === "number" ? p.rating : null,
      reviews: p.userRatingCount ?? 0,
      reviewUrl: reviewUrlFor(p.id),
    }));
  return Response.json({ places }, { headers: { "Cache-Control": "no-store" } });
}
