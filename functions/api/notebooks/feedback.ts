type Env = {
  TELEGRAM_BOT_TOKEN?: string;
  TELEGRAM_CHAT_ID?: string;
};

type FeedbackPayload = {
  message?: unknown;
  contact?: unknown;
  website?: unknown;
};

type PagesContext = {
  request: Request;
  env: Env;
};

const json = (body: Record<string, string>, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });

export async function onRequestPost({ request, env }: PagesContext): Promise<Response> {
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return json({ error: "Unsupported content type" }, 415);
  }

  let payload: FeedbackPayload;
  try {
    payload = (await request.json()) as FeedbackPayload;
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
  if (!env.TELEGRAM_BOT_TOKEN || !env.TELEGRAM_CHAT_ID) {
    return json({ error: "Feedback delivery is not configured" }, 503);
  }

  const text = [
    "Новий відгук про цифрові блокноти",
    "",
    message,
    "",
    `Контакт: ${contact || "не вказано"}`,
    `Час: ${new Date().toLocaleString("uk-UA", { timeZone: "Europe/Kyiv" })}`,
  ].join("\n");

  try {
    const response = await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: env.TELEGRAM_CHAT_ID, text, disable_web_page_preview: true }),
    });
    if (!response.ok) return json({ error: "Feedback delivery failed" }, 502);
    return json({ ok: "true" }, 201);
  } catch {
    return json({ error: "Feedback delivery failed" }, 502);
  }
}
