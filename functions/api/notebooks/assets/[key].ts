import { authenticated, json, readCatalog, type NotebookContext } from "../../../../src/server/notebooks";

export async function onRequestGet({ request, env, params }: NotebookContext) {
  const key = params?.key ?? "";
  if (!env.NOTEBOOKS_BUCKET || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(pdf|png|jpg|webp)$/i.test(key)) return json({ error: "Файл не знайдено" }, 404);
  const path = `/api/notebooks/assets/${key}`;
  const { products } = await readCatalog(env.NOTEBOOKS_BUCKET);
  const published = products.some((p) => p.active && (p.downloadLink === path || p.files?.some(file => file.url === path) || p.gallery.some((image) => image.src === path)));
  if (!published && !await authenticated(request, env)) return json({ error: "Файл не знайдено" }, 404);
  const object = await env.NOTEBOOKS_BUCKET.get(`assets/${key}`);
  if (!object) return json({ error: "Файл не знайдено" }, 404);
  return new Response(object.body, { headers: {
    "Content-Type": object.httpMetadata?.contentType ?? "application/octet-stream",
    "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff",
  } });
}
