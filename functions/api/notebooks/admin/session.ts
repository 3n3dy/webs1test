import { authenticated, clearSessionCookie, configured, json, passwordMatches, readLimited, sameOrigin, sessionCookie, type NotebookContext } from "../../../../src/server/notebooks";

export async function onRequest({ request, env }: NotebookContext) {
  if (request.method === "GET") return json({ configured: configured(env), authenticated: await authenticated(request, env), storageReady: Boolean(env.NOTEBOOKS_BUCKET), passwordReady: (env.NOTEBOOKS_ADMIN_PASSWORD?.length ?? 0) >= 24 });
  if (!sameOrigin(request)) return json({ error: "Доступ заборонено" }, 403);
  if (request.method === "DELETE") {
    const response = json({ ok: true });
    response.headers.set("Set-Cookie", clearSessionCookie());
    return response;
  }
  if (request.method !== "POST") return json({ error: "Метод не підтримується" }, 405);
  if (!configured(env) || !env.NOTEBOOKS_ADMIN_PASSWORD) return json({ error: "Доступ до панелі ще не налаштовано" }, 503);
  try {
    const body = await readLimited(request, 4096);
    const data = body && JSON.parse(new TextDecoder().decode(body));
    if (!data || typeof data.password !== "string" || data.password.length > 512 || !await passwordMatches(data.password, env.NOTEBOOKS_ADMIN_PASSWORD)) {
      return json({ error: "Неправильний пароль" }, 401);
    }
    const response = json({ ok: true });
    response.headers.set("Set-Cookie", await sessionCookie(env.NOTEBOOKS_ADMIN_PASSWORD));
    return response;
  } catch {
    return json({ error: "Некоректний запит" }, 400);
  }
}
