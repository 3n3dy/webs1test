import type { NotebookProduct } from "../data/notebooks";

export const MAX_PREVIEW_IMAGES = 3;
export const MAX_NOTEBOOK_FILES = 50;

export function notebookFiles(product: NotebookProduct): { url: string; name: string }[] {
  if (product.files?.length) return product.files;
  if (!product.downloadLink) return [];
  const extension = /\.png$/i.test(product.downloadLink) ? ".png" : /\.pdf$/i.test(product.downloadLink) ? ".pdf" : "";
  return [{ url: product.downloadLink, name: product.title + extension }];
}

export function replacePrimaryFile(product: NotebookProduct, url: string, name: string): Partial<NotebookProduct> {
  return {
    downloadLink: url,
    files: product.files?.length ? [{ url, name }, ...product.files.slice(1)] : undefined,
  };
}

const asset = /^\/api\/notebooks\/assets\/[0-9a-f-]{36}\.(pdf|png|jpg|webp)$/i;
const local = /^\/notebooks\/[a-z0-9-]+\.(pdf|png|jpg|webp)$/i;

function fileType(path: string, kind: "template" | "image") {
  if (typeof path !== "string" || (!asset.test(path) && !local.test(path))) return false;
  return kind === "template" ? /\.(pdf|png)$/i.test(path) : /\.(png|jpg|webp)$/i.test(path);
}

function driveLink(path: string) {
  try {
    const url = new URL(path);
    return url.origin === "https://drive.google.com" && (/^\/file\/d\/[\w-]+/.test(url.pathname) || Boolean(url.searchParams.get("id")));
  } catch { return false; }
}

export function prepareNotebookProducts(products: NotebookProduct[]): NotebookProduct[] {
  return products.map(product => {
    const gallery = product.gallery.filter(image => image.src.trim());
    if (!gallery.length && /\.png$/i.test(product.downloadLink) && fileType(product.downloadLink, "template")) {
      gallery.push({ src: product.downloadLink, alt: "" });
    }
    return {
      ...product, title: product.title.trim(),
      gallery: gallery.map((image, index) => ({
        ...image,
        alt: image.alt.trim() || `Перегляд «${product.title.trim() || "Макет"}», зображення ${index + 1}`.slice(0, 200),
      })),
    };
  });
}

export function notebookCatalogError(value: unknown): string | null {
  if (!Array.isArray(value) || value.length > 200) return "Некоректний каталог.";
  const ids = new Set<string>();
  for (const item of value) {
    if (!item || typeof item !== "object") return "Некоректний макет.";
    const p = item as NotebookProduct;
    const bounded = (s: unknown, max: number) => typeof s === "string" && s.trim().length > 0 && s.length <= max;
    if (typeof p.id !== "string" || !/^[a-z0-9-]{1,80}$/.test(p.id) || ids.has(p.id)) return "Некоректний або повторний ідентифікатор макета.";
    ids.add(p.id);
    const name = bounded(p.title, 120) ? `«${p.title}»` : "Новий макет";
    if (!bounded(p.title, 120)) return `${name} — вкажіть назву.`;
    if (!["Блокнот", "Шаблон сторінки"].includes(p.type) || typeof p.active !== "boolean") return `${name} — перевірте тип макета.`;
    if (typeof p.description !== "string" || p.description.length > 2000 || (p.active && !bounded(p.description, 2000))) return `${name} — додайте опис.`;
    if (!bounded(p.format, 100) || !bounded(p.orientation, 100)) return `${name} — перевірте формат та орієнтацію.`;
    if (typeof p.downloadLink !== "string" || ((p.active || p.downloadLink) && !fileType(p.downloadLink, "template") && !driveLink(p.downloadLink))) return `${name} — завантажте PDF або PNG із комп’ютера.`;
    if (p.files !== undefined) {
      if (!Array.isArray(p.files) || p.files.length > MAX_NOTEBOOK_FILES ||
        !p.files.every(file => file && bounded(file.name, 200) && typeof file.url === "string" &&
          (fileType(file.url, "template") || driveLink(file.url))) ||
        new Set(p.files.map(file => file.url)).size !== p.files.length ||
        (p.files.length > 0 ? p.files[0].url !== p.downloadLink : Boolean(p.downloadLink))) {
        return `${name} — перевірте файли макета.`;
      }
    }
    if (!Array.isArray(p.gallery) || p.gallery.length > 12
      || !p.gallery.every(image => image && fileType(image.src, "image") && bounded(image.alt, 200))) return `${name} — завантажте зображення для перегляду.`;
  }
  return null;
}

// Keep older galleries intact until they are edited down to the new limit.
export function previewLimitError(products: NotebookProduct[], previous: NotebookProduct[]): string | null {
  for (const product of products) {
    if (product.gallery.length <= MAX_PREVIEW_IMAGES) continue;
    const old = previous.find(item => item.id === product.id);
    if (!old || JSON.stringify(old.gallery.map(image => image.src)) !== JSON.stringify(product.gallery.map(image => image.src))) {
      return `«${product.title}» — можна додати до ${MAX_PREVIEW_IMAGES} зображень для перегляду.`;
    }
  }
  return null;
}
