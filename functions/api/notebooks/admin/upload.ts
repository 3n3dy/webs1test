import { authenticated, json, readLimited, sameOrigin, type NotebookContext } from "../../../../src/server/notebooks";

export async function onRequestPost({ request, env }: NotebookContext) {
  if (!sameOrigin(request) || !await authenticated(request, env)) return json({ error: "Доступ заборонено" }, 403);
  if (!env.NOTEBOOKS_BUCKET) return json({ error: "Сховище ще не налаштовано" }, 503);
  const body = await readLimited(request, 15 * 1024 * 1024);
  if (!body?.byteLength) return json({ error: "Файл порожній або перевищує 15 МБ" }, 400);
  const bytes = new Uint8Array(body);
  const ascii = (start: number, end: number) => String.fromCharCode(...bytes.slice(start, end));
  // PDF headers can occur after a short leading prefix.
  const pdfHeader = bytes[0] !== 0x89 && bytes[0] !== 0xff && ascii(0, 4) !== "RIFF" && ascii(0, Math.min(1024, bytes.length)).match(/%PDF-\d\.\d/);
  const kind = pdfHeader ? ["pdf", "application/pdf"]
    : bytes[0] === 0x89 && ascii(1, 4) === "PNG" && bytes[4] === 0x0d ? ["png", "image/png"]
      : bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff ? ["jpg", "image/jpeg"]
        : ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP" ? ["webp", "image/webp"] : null;
  if (!kind) return json({ error: "Дозволено PDF, PNG, JPEG або WebP" }, 400);
  const key = `${crypto.randomUUID()}.${kind[0]}`;
  await env.NOTEBOOKS_BUCKET.put(`assets/${key}`, body, { httpMetadata: { contentType: kind[1] } });
  return json({ url: `/api/notebooks/assets/${key}`, contentType: kind[1] }, 201);
}
