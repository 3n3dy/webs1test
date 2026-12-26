import { readCatalog, type NotebookEnv } from "../../../src/server/notebooks";
import { notebooks } from "../../../src/data/notebooks";

type Env = NotebookEnv & {
  TELEGRAM_BOT_TOKEN?: string;
  TELEGRAM_CHAT_ID?: string;
};

type ExecutionContext = {
  waitUntil(promise: Promise<unknown>): void;
};

type PagesContext = {
  request: Request;
  env: Env;
  waitUntil: ExecutionContext["waitUntil"];
};

export async function onRequestPost({ request, env, waitUntil }: PagesContext): Promise<Response> {
  if (!env.TELEGRAM_BOT_TOKEN || !env.TELEGRAM_CHAT_ID) {
    return new Response(null, { status: 204 });
  }

  let payload: { productId?: unknown };
  try {
    payload = (await request.json()) as { productId?: unknown };
  } catch {
    return new Response(null, { status: 204 });
  }

  const productId = typeof payload.productId === "string" ? payload.productId : "";
  const products = env.NOTEBOOKS_BUCKET ? (await readCatalog(env.NOTEBOOKS_BUCKET)).products : notebooks;
  const title = products.find((product) => product.id === productId && product.active)?.title;
  if (!title) return new Response(null, { status: 204 });

  const userAgent = request.headers.get("user-agent") ?? "";
  const device = /iPad|iPhone|iPod/i.test(userAgent)
    ? "iPad / iPhone"
    : /Android/i.test(userAgent)
      ? "Android"
      : "Комп’ютер / інший пристрій";
  const text = [
    "Завантаження цифрового макета",
    `Макет: ${title}`,
    `Пристрій: ${device}`,
    `Час: ${new Date().toLocaleString("uk-UA", { timeZone: "Europe/Kyiv" })}`,
  ].join("\n");

  const delivery = fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: env.TELEGRAM_CHAT_ID, text, disable_web_page_preview: true }),
  }).catch(() => undefined);

  waitUntil(delivery);
  return new Response(null, { status: 204 });
}
