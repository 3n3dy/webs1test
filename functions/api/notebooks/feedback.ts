type Env = {
  CLOUDFLARE_EMAIL_ACCOUNT_ID?: string;
  CLOUDFLARE_EMAIL_API_TOKEN?: string;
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
  if (Number(request.headers.get("content-length") || 0) > 16000) {
    return json({ error: "Request too large" }, 413);
  }

  let payload: FeedbackPayload;
  try {
    const value: unknown = await request.json();
    if (!value || typeof value !== "object" || Array.isArray(value)) {
      return json({ error: "Invalid request" }, 400);
    }
    payload = value as FeedbackPayload;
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
  if (!env.CLOUDFLARE_EMAIL_ACCOUNT_ID || !env.CLOUDFLARE_EMAIL_API_TOKEN) {
    return json({ error: "Email delivery is not configured" }, 503);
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
    const response = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(env.CLOUDFLARE_EMAIL_ACCOUNT_ID)}/email/sending/send`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${env.CLOUDFLARE_EMAIL_API_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "feedback@zvychaika.com",
          to: "hello@zvychaika.com",
          subject: "Відгук про цифрові блокноти",
          text,
        }),
      },
    );
    const result = await response.json() as {
      success?: boolean;
      result?: { delivered?: string[]; queued?: string[]; permanent_bounces?: string[]; suppressed_recipients?: string[] };
    };
    const accepted = [...(result.result?.delivered ?? []), ...(result.result?.queued ?? [])];
    if (!response.ok || !result.success || !accepted.includes("hello@zvychaika.com")) {
      return json({ error: "Email delivery failed" }, 502);
    }
    return json({ ok: "true" }, 201);
  } catch {
    return json({ error: "Email delivery failed" }, 502);
  }
}
