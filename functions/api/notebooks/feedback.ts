import { GOOGLE_SCRIPT_URL } from "../../../src/utils/formHelpers";

type PagesContext = { request: Request };

const json = (body: Record<string, string>, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });

export async function onRequestPost({ request }: PagesContext): Promise<Response> {
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return json({ error: "Unsupported content type" }, 415);
  }
  if (Number(request.headers.get("content-length") || 0) > 16000) {
    return json({ error: "Request too large" }, 413);
  }

  let payload: { message?: unknown; contact?: unknown; website?: unknown };
  try {
    const value: unknown = await request.json();
    if (!value || typeof value !== "object" || Array.isArray(value)) {
      return json({ error: "Invalid request" }, 400);
    }
    payload = value;
  } catch {
    return json({ error: "Invalid request" }, 400);
  }

  if (typeof payload.website === "string" && payload.website.trim()) {
    return new Response(null, { status: 204 });
  }
  const message = typeof payload.message === "string" ? payload.message.trim() : "";
  const contact = typeof payload.contact === "string" ? payload.contact.trim() : "";
  if (!message || message.length > 2000 || contact.length > 200) {
    return json({ error: "Invalid feedback" }, 400);
  }

  try {
    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain" },
      body: JSON.stringify({
        type: "notebook_feedback",
        message,
        contact,
        timestamp: new Date().toISOString(),
      }),
      redirect: "follow",
    });
    const result = await response.json() as { ok?: boolean; type?: string };
    if (!response.ok || result.ok !== true || result.type !== "notebook_feedback") {
      return json({ error: "Email delivery not confirmed" }, 502);
    }
    return json({ ok: "true" }, 201);
  } catch {
    return json({ error: "Feedback delivery failed" }, 502);
  }
}
