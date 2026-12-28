import { notebookCatalogError, previewLimitError } from "../../../../src/utils/notebookCatalog";
import { authenticated, configured, json, readCatalog, readLimited, sameOrigin, validProducts, writeCatalog, type NotebookContext } from "../../../../src/server/notebooks";

export async function onRequest({ request, env }: NotebookContext) {
  if (!configured(env) || !env.NOTEBOOKS_BUCKET) return json({ error: "Сховище ще не налаштовано" }, 503);
  if (!await authenticated(request, env)) return json({ error: "Увійдіть до панелі" }, 401);
  if (request.method === "GET") return json(await readCatalog(env.NOTEBOOKS_BUCKET));
  if (request.method !== "PUT") return json({ error: "Метод не підтримується" }, 405);
  if (!sameOrigin(request)) return json({ error: "Доступ заборонено" }, 403);
  try {
    const body = await readLimited(request, 512 * 1024);
    const data = body && JSON.parse(new TextDecoder().decode(body));
    if (!data || typeof data.revision !== "string" || !/^(initial|[a-f0-9]+)$/i.test(data.revision) || !validProducts(data.products)) {
      return json({ error: data && notebookCatalogError(data.products) || "Перевірте дані каталогу" }, 400);
    }
    const previous = await readCatalog(env.NOTEBOOKS_BUCKET);
    const limitError = previewLimitError(data.products, previous.products);
    if (limitError) return json({ error: limitError }, 400);
    const saved = await writeCatalog(env.NOTEBOOKS_BUCKET, data.products, data.revision);
    if (!saved) return json({ error: "Каталог уже змінився. Оновіть сторінку перед збереженням" }, 409);
    return json({ revision: saved.etag });
  } catch {
    return json({ error: "Не вдалося зберегти каталог" }, 400);
  }
}
