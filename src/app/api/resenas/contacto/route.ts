// Guarda el contacto de quien descarga el kit de reseñas.
// Si están SUPABASE_URL y SUPABASE_SERVICE_ROLE_KEY, lo guarda en la tabla
// review_kit_leads; si no, queda en los registros de Vercel (Logs) con la marca
// [kit-resenas] para poder buscarlo.
export const maxDuration = 10;

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "invalid" }, { status: 400 });
  }
  const lead = {
    name: clean(body.name, 80),
    whatsapp: clean(body.whatsapp, 30),
    email: clean(body.email, 120),
    business_type: clean(body.type, 80),
    business: clean(body.business, 160),
    place_id: clean(body.placeId, 200),
    review_url: clean(body.reviewUrl, 400),
    lang: body.lang === "en" ? "en" : "es",
  };
  const digits = lead.whatsapp.replace(/\D/g, "");
  if (lead.name.length < 2 || digits.length < 8 || digits.length > 15 || !lead.business) {
    return Response.json({ error: "invalid" }, { status: 400 });
  }
  if (lead.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) lead.email = "";

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  let saved = false;
  if (url && key) {
    try {
      const res = await fetch(`${url.replace(/\/$/, "")}/rest/v1/review_kit_leads`, {
        method: "POST",
        headers: {
          apikey: key,
          Authorization: `Bearer ${key}`,
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify(lead),
        signal: AbortSignal.timeout(6_000),
      });
      saved = res.ok;
    } catch {
      saved = false;
    }
  }
  // Siempre queda también en los registros, por si la base de datos falla.
  console.log(`[kit-resenas] ${JSON.stringify({ ...lead, saved, at: new Date().toISOString() })}`);
  return Response.json({ ok: true });
}
