import { notebooks, type NotebookProduct } from "../data/notebooks";
import { notebookCatalogError } from "../utils/notebookCatalog";

type StoredObject = {
  etag: string;
  body: ReadableStream;
  httpMetadata?: { contentType?: string };
  json(): Promise<unknown>;
};

type Bucket = {
  get(key: string): Promise<StoredObject | null>;
  put(key: string, value: string | ArrayBuffer, options?: {
    onlyIf?: Headers;
    httpMetadata?: { contentType: string };
  }): Promise<{ etag: string } | null>;
};

export type NotebookEnv = {
  NOTEBOOKS_BUCKET?: Bucket;
  NOTEBOOKS_ADMIN_PASSWORD?: string;
};

export type NotebookContext = { request: Request; env: NotebookEnv; params?: Record<string, string> };
const catalogKey = "catalog.json";
const cookieName = "__Host-notebooks_session";
const sessionSeconds = 8 * 60 * 60;
const encoder = new TextEncoder();

export const json = (value: unknown, status = 200) => Response.json(value, {
  status,
  headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" },
});

export const sameOrigin = (request: Request) => request.headers.get("Origin") === new URL(request.url).origin;
export const MIN_ADMIN_PASSWORD_LENGTH = 12;
export const passwordReady = (env: NotebookEnv) => (env.NOTEBOOKS_ADMIN_PASSWORD?.length ?? 0) >= MIN_ADMIN_PASSWORD_LENGTH;
export const configured = (env: NotebookEnv) => Boolean(env.NOTEBOOKS_BUCKET && passwordReady(env));

const signingKey = (password: string) => crypto.subtle.importKey(
  "raw", encoder.encode(password), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"],
);

const encode = (bytes: Uint8Array) => btoa(Array.from(bytes, (byte) => String.fromCharCode(byte)).join(""))
  .replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

export async function passwordMatches(input: string, password: string) {
  const [a, b] = await Promise.all([input, password].map((value) => crypto.subtle.digest("SHA-256", encoder.encode(value))));
  const left = new Uint8Array(a), right = new Uint8Array(b);
  let difference = 0;
  for (let index = 0; index < left.length; index++) difference |= left[index] ^ right[index];
  return difference === 0;
}

export async function sessionCookie(password: string) {
  const value = `${Math.floor(Date.now() / 1000) + sessionSeconds}.${crypto.randomUUID()}`;
  const signature = await crypto.subtle.sign("HMAC", await signingKey(password), encoder.encode(value));
  return `${cookieName}=${value}.${encode(new Uint8Array(signature))}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${sessionSeconds}`;
}

export const clearSessionCookie = () => `${cookieName}=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0`;

export async function authenticated(request: Request, env: NotebookEnv) {
  const password = env.NOTEBOOKS_ADMIN_PASSWORD;
  if (!password || password.length < MIN_ADMIN_PASSWORD_LENGTH) return false;
  const cookie = request.headers.get("Cookie")?.split(";").map((part) => part.trim())
    .find((part) => part.startsWith(`${cookieName}=`))?.slice(cookieName.length + 1);
  if (!cookie) return false;
  const [expires, nonce, signature, extra] = cookie.split(".");
  if (!expires || !nonce || !signature || extra || !/^\d+$/.test(expires) || Number(expires) <= Date.now() / 1000) return false;
  try {
    const bytes = Uint8Array.from(atob(signature.replace(/-/g, "+").replace(/_/g, "/")), (char) => char.charCodeAt(0));
    return await crypto.subtle.verify("HMAC", await signingKey(password), bytes, encoder.encode(`${expires}.${nonce}`));
  } catch {
    return false;
  }
}

export async function readCatalog(bucket: Bucket) {
  const object = await bucket.get(catalogKey);
  if (!object) return { products: notebooks, revision: "initial" };
  const products = await object.json() as NotebookProduct[];
  return { products, revision: object.etag };
}

export function validProducts(value: unknown): value is NotebookProduct[] {
  return notebookCatalogError(value) === null;
}

export async function writeCatalog(bucket: Bucket, products: NotebookProduct[], revision: string) {
  const condition = new Headers(revision === "initial" ? { "If-None-Match": "*" } : { "If-Match": `"${revision}"` });
  return bucket.put(catalogKey, JSON.stringify(products), { onlyIf: condition, httpMetadata: { contentType: "application/json" } });
}

export async function readLimited(request: Request, limit: number) {
  if (Number(request.headers.get("Content-Length") ?? 0) > limit || !request.body) return null;
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let length = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    length += value.byteLength;
    if (length > limit) { await reader.cancel(); return null; }
    chunks.push(value);
  }
  const result = new Uint8Array(length);
  let offset = 0;
  for (const chunk of chunks) { result.set(chunk, offset); offset += chunk.byteLength; }
  return result.buffer;
}
