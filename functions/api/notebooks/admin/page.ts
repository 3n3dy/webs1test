import { authenticated, configured, json, readLimited, sameOrigin, type NotebookContext } from "../../../../src/server/notebooks";
import { readNotebookPage, validNotebookPage, writeNotebookPage } from "../../../../src/server/notebookPage";

export async function onRequest({ request, env }: NotebookContext) {
  if (!configured(env) || !env.NOTEBOOKS_BUCKET) return json({ error: "Сховище ще не налаштовано" }, 503);
  if (!await authenticated(request, env)) return json({ error: "Увійдіть до панелі" }, 401);
  if (request.method === "GET") return json(await readNotebookPage(env.NOTEBOOKS_BUCKET));
  if (request.method !== "PUT") return json({ error: "Метод не підтримується" }, 405);
  if (!sameOrigin(request)) return json({ error: "Доступ заборонено" }, 403);
  try {
    const body = await readLimited(request, 128 * 1024);
    const data = body && JSON.parse(new TextDecoder().decode(body));
    if (!data || typeof data.revision !== "string" || !/^(initial|[a-f0-9]+)$/i.test(data.revision) || !validNotebookPage(data.page)) {
      return json({ error: "Перевірте поля сторінки" }, 400);
    }
    const saved = await writeNotebookPage(env.NOTEBOOKS_BUCKET, data.page, data.revision);
    if (!saved) return json({ error: "Сторінка вже змінилася. Оновіть її перед збереженням" }, 409);
    return json({ revision: saved.etag });
  } catch {
    return json({ error: "Не вдалося зберегти сторінку" }, 400);
  }
}
