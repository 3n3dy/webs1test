import { useEffect, useRef, useState, type FormEvent } from "react";
import NotebookPageEditor from "./NotebookPageEditor";
import NotebookBatchUpload, { type NotebookBatch } from "./NotebookBatchUpload";
import type { NotebookProduct } from "../data/notebooks";
import { MAX_PREVIEW_IMAGES, MAX_NOTEBOOK_FILES, notebookFiles, replacePrimaryFile, notebookCatalogError, prepareNotebookProducts } from "../utils/notebookCatalog";

const base = "/api/notebooks/admin";
const field = "mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-100";
const button = "rounded-xl bg-purple-700 px-4 py-2 font-semibold text-white hover:bg-purple-800 disabled:opacity-50";
const secondary = "rounded-xl border border-slate-300 bg-white px-4 py-2 font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50";

async function api(path: string, options?: RequestInit) {
  const response = await fetch(`${base}/${path}`, options);
  const data = await response.json().catch(() => null);
  if (!response.ok || !data) throw new Error(data?.error ?? "Не вдалося зв’язатися із сервером");
  return data;
}

function emptyProduct(): NotebookProduct {
  return {
    id: crypto.randomUUID(), title: "", type: "Шаблон сторінки", description: "", format: "PDF",
    orientation: "A4, вертикальна", downloadLink: "", gallery: [{ src: "", alt: "" }], active: false,
  };
}

export default function NotebooksAdmin() {
  const [access, setAccess] = useState<"loading" | "unconfigured" | "login" | "admin">("loading");
  const [tab, setTab] = useState<"catalog" | "page">("catalog");
  const [pageDirty, setPageDirty] = useState(false);
  const [password, setPassword] = useState("");
  const [products, setProducts] = useState<NotebookProduct[]>([]);
  const [revision, setRevision] = useState("");
  const [selected, setSelected] = useState<string | null>(null);
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const uploadedFiles = useRef(new WeakMap<File, string>());

  const load = async () => {
    const data = await api("catalog");
    setProducts(data.products);
    setRevision(data.revision);
    setSelected(data.products[0]?.id ?? null);
    setDirty(false);
  };

  useEffect(() => {
    let active = true;
    void api("session").then(async (data) => {
      if (!active) return;
      if (!data.configured) { setAccess("unconfigured"); return; }
      if (data.authenticated) {
        const catalog = await api("catalog");
        if (!active) return;
        setProducts(catalog.products); setRevision(catalog.revision); setSelected(catalog.products[0]?.id ?? null);
        setAccess("admin");
      } else setAccess("login");
    }).catch(() => { if (active) { setAccess("unconfigured"); setMessage("Сервер панелі недоступний"); } });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!dirty && !pageDirty) return;
    const warn = (event: BeforeUnloadEvent) => { event.preventDefault(); };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty, pageDirty]);

  const login = async (event: FormEvent) => {
    event.preventDefault(); setBusy(true); setMessage("");
    try {
      await api("session", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) });
      setPassword(""); await load(); setAccess("admin");
    } catch (error) { setMessage(error instanceof Error ? error.message : "Не вдалося увійти"); }
    finally { setBusy(false); }
  };

  const update = (id: string, changes: Partial<NotebookProduct>) => {
    setProducts((items) => items.map((item) => item.id === id ? { ...item, ...changes } : item));
    setDirty(true); setMessage("");
  };

  const add = () => {
    const product = emptyProduct();
    setProducts((items) => [...items, product]); setSelected(product.id); setDirty(true); setMessage("");
  };

  const move = (id: string, direction: -1 | 1) => {
    const index = products.findIndex(item => item.id === id);
    const next = index + direction;
    if (index < 0 || next < 0 || next >= products.length) return;
    const reordered = [...products];
    [reordered[index], reordered[next]] = [reordered[next], reordered[index]];
    setProducts(reordered); setDirty(true); setMessage("");
  };

  const remove = (id: string) => {
    if (!window.confirm("Видалити цей макет із каталогу після збереження?")) return;
    const remaining = products.filter((item) => item.id !== id);
    setProducts(remaining); setSelected(remaining[0]?.id ?? null); setDirty(true); setMessage("");
  };

  const save = async () => {
    const prepared = prepareNotebookProducts(products);
    const error = notebookCatalogError(prepared);
    if (error) { setMessage(error); return; }
    setBusy(true); setMessage("");
    try {
      const result = await api("catalog", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ products: prepared, revision }) });
      setProducts(prepared); setRevision(result.revision); setDirty(false); setMessage("Каталог збережено. Опубліковані макети вже доступні на сайті.");
    } catch (error) { setMessage(error instanceof Error ? error.message : "Не вдалося зберегти"); }
    finally { setBusy(false); }
  };

  const upload = async (file: File, kind: "template" | "image", apply: (url: string) => void) => {
    setBusy(true); setMessage("");
    try {
      const result = await api("upload", { method: "POST", body: file });
      if (kind === "template" ? !["application/pdf", "image/png"].includes(result.contentType) : !result.contentType.startsWith("image/")) {
        throw new Error(kind === "template" ? "Оберіть файл PDF або PNG" : "Оберіть зображення");
      }
      apply(result.url); setMessage("Файл завантажено. Збережіть каталог, щоб опублікувати зміни.");
    } catch (error) { setMessage(error instanceof Error ? error.message : "Не вдалося завантажити файл"); }
    finally { setBusy(false); }
  };

  const uploadBatch = async ({ templates, images }: NotebookBatch) => {
    const current = products.find(item => item.id === selected);
    if (!current) { setMessage("Спочатку оберіть макет."); return false; }
    const existing = notebookFiles(current);
    if (existing.length + templates.length > MAX_NOTEBOOK_FILES) {
      setMessage("До одного макета можна додати до 50 файлів."); return false;
    }
    if (current.gallery.filter(image => image.src).length + images.length > MAX_PREVIEW_IMAGES) {
      setMessage("До одного макета можна додати до 3 зображень."); return false;
    }
    setBusy(true); setMessage("");
    const send = async (file: File, template: boolean) => {
      const cached = uploadedFiles.current.get(file);
      if (cached) return cached;
      const result = await api("upload", { method: "POST", body: file });
      if (template ? !["application/pdf", "image/png"].includes(result.contentType) : !result.contentType.startsWith("image/")) throw new Error("Невірний тип файлу: " + file.name);
      uploadedFiles.current.set(file, result.url);
      return result.url as string;
    };
    try {
      const files = [];
      for (const file of templates) files.push({ url: await send(file, true), name: file.name.slice(0, 200) });
      const previews = [];
      for (const image of images) previews.push({ src: await send(image, false), alt: "" });
      setProducts(items => items.map(item => {
        if (item.id !== current.id) return item;
        const allFiles = [...notebookFiles(item), ...files];
        const gallery = [...item.gallery.filter(image => image.src), ...previews];
        if (!gallery.length && files.length && /\.png$/i.test(files[0].url)) gallery.push({ src: files[0].url, alt: "" });
        return {
          ...item, files: allFiles, downloadLink: allFiles[0]?.url ?? "",
          format: !existing.length && files.length && /\.png$/i.test(files[0].url) ? "PNG" : item.format,
          gallery,
        };
      }));
      setDirty(true); setMessage("Файли додано до поточного макета. Збережіть каталог.");
      return true;
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Не вдалося завантажити файли");
      return false;
    } finally { setBusy(false); }
  };

  const logout = async () => {
    if ((dirty || pageDirty) && !window.confirm("Вийти без збереження змін?")) return;
    setBusy(true);
    try {
      await api("session", { method: "DELETE" });
      setPageDirty(false); setTab("catalog"); setProducts([]); setRevision(""); setSelected(null); setDirty(false); setAccess("login"); setMessage("");
    } catch (error) { setMessage(error instanceof Error ? error.message : "Не вдалося вийти"); }
    finally { setBusy(false); }
  };

  const product = products.find((item) => item.id === selected);
  return (
    <main className="min-h-screen bg-slate-100 px-4 py-8 text-slate-900 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <a href="/notebooks" className="text-sm font-semibold text-purple-700 underline">До каталогу блокнотів</a>
        <h1 className="mt-4 text-3xl font-bold">Керування блокнотами</h1>
        {message && <p role="status" className="mt-4 rounded-xl bg-white p-3 text-sm text-slate-700 shadow-sm">{message}</p>}
        {access === "loading" && <p className="mt-6">Завантаження…</p>}
        {access === "unconfigured" && <p className="mt-6 rounded-xl bg-amber-50 p-4">Доступ до панелі ще не налаштовано в Cloudflare.</p>}
        {access === "login" && <form onSubmit={login} className="mt-6 max-w-md rounded-2xl bg-white p-6 shadow-sm">
          <label className="font-semibold">Пароль адміністратора
            <input type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} className={field} />
          </label>
          <button className={`${button} mt-4`} disabled={busy}>Увійти</button>
        </form>}
        {access === "admin" && <>
          <div className="mt-6 flex flex-wrap gap-2" aria-label="Розділи редактора">
            <button className={tab === "catalog" ? button : secondary} onClick={() => setTab("catalog")}>Макети</button>
            <button className={tab === "page" ? button : secondary} onClick={() => setTab("page")}>Сторінка сайту</button>
            <button className={secondary} onClick={logout} disabled={busy}>Вийти</button>
          </div>
          <div hidden={tab !== "page"}><NotebookPageEditor onDirty={setPageDirty} /></div>
          <div hidden={tab !== "catalog"}>
          <div className="mt-6 flex flex-wrap gap-3">
            <button className={button} onClick={save} disabled={busy || !dirty}>Зберегти каталог</button>
            <button className={secondary} onClick={add} disabled={busy}>Додати макет</button>
            <span className="self-center text-sm text-slate-600">{dirty ? "Є незбережені зміни" : "Усі зміни збережено"}</span>
          </div>
          <div className="mt-6 grid items-start gap-5 lg:grid-cols-[240px_minmax(0,1fr)]">
            <nav aria-label="Макети" className="space-y-2 rounded-2xl bg-white p-4">
              {products.map((item) => <button key={item.id} onClick={() => setSelected(item.id)} className={`block w-full rounded-lg px-3 py-2 text-left ${selected === item.id ? "bg-purple-100 font-semibold text-purple-900" : "hover:bg-slate-100"}`}>
                {item.title || "Новий макет"} {!item.active && <span className="text-xs text-slate-500">· чернетка</span>}
              </button>)}
              {!products.length && <p className="text-sm text-slate-500">Каталог порожній</p>}
            </nav>
            {product && <fieldset disabled={busy} className="space-y-4 rounded-2xl bg-white p-5 shadow-sm sm:p-7">
              <div className="flex flex-wrap gap-2">
                <button type="button" className={secondary} disabled={products[0]?.id === product.id} onClick={() => move(product.id, -1)}>Перемістити вище</button>
                <button type="button" className={secondary} disabled={products[products.length - 1]?.id === product.id} onClick={() => move(product.id, 1)}>Перемістити нижче</button>
              </div>
              <label className="block font-semibold">Назва<input className={field} maxLength={120} value={product.title} onChange={(e) => update(product.id, { title: e.target.value })} /></label>
              <label className="block font-semibold">Тип<select className={field} value={product.type} onChange={(e) => update(product.id, { type: e.target.value as NotebookProduct["type"] })}>
                <option>Блокнот</option><option>Шаблон сторінки</option>
              </select></label>
              <label className="block font-semibold">Опис<textarea className={field} rows={4} maxLength={2000} value={product.description} onChange={(e) => update(product.id, { description: e.target.value })} /></label>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block font-semibold">Формат<input className={field} maxLength={100} value={product.format} onChange={(e) => update(product.id, { format: e.target.value })} /></label>
                <label className="block font-semibold">Орієнтація<input className={field} maxLength={100} value={product.orientation} onChange={(e) => update(product.id, { orientation: e.target.value })} /></label>
              </div>
              <NotebookBatchUpload onUpload={uploadBatch} disabled={busy} />
              <div className="space-y-2">
              <label className="block text-sm font-semibold text-purple-800">Завантажити файл макета PDF або PNG<input className="mt-2 block max-w-full text-sm" type="file" accept="application/pdf,image/png,.pdf,.png" onChange={(e) => { const file = e.target.files?.[0]; if (file) void upload(file, "template", (url) => update(product.id, { ...replacePrimaryFile(product, url, file.name.slice(0, 200)), ...(/\.png$/i.test(url) && product.format === "PDF" ? { format: "PNG" } : {}), ...(/\.png$/i.test(url) && !product.gallery.some(image => image.src) ? { gallery: [{ src: url, alt: "" }] } : {}) })); e.target.value = ""; }} /></label>
              {product.downloadLink && <p className="text-sm text-emerald-700">Файл макета додано</p>}
              <details className="text-sm text-slate-600">
                <summary className="cursor-pointer">Або використати посилання Google Drive</summary>
                <input aria-label="Посилання Google Drive" className={field} value={product.downloadLink} onChange={(e) => update(product.id, replacePrimaryFile(product, e.target.value, product.files?.[0]?.name ?? product.title ?? "Макет"))} />
              </details>
              </div>
              {notebookFiles(product).length > 0 && <div className="space-y-2">
                <h2 className="text-lg font-bold">Файли цього макета</h2>
                {notebookFiles(product).map((file, index) => <div key={file.url} className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 p-3">
                  <span className="break-all text-sm">{file.name}</span>
                  <button type="button" className={secondary} onClick={() => {
                    const remaining = notebookFiles(product).filter((_, i) => i !== index);
                    update(product.id, { files: remaining, downloadLink: remaining[0]?.url ?? "" });
                  }}>Прибрати файл</button>
                </div>)}
              </div>}
              <h2 className="pt-2 text-xl font-bold">Зображення для перегляду</h2>
              <p className="text-sm text-slate-600">Додайте до 3 PNG із комп’ютера. Можна вибрати кілька файлів одночасно.</p>
              {product.gallery.filter(image => image.src).map((image, index) => <div key={index} className="rounded-xl border border-slate-200 p-3">
                <img src={image.src} alt={image.alt} className="mb-3 max-h-40 max-w-full rounded-lg object-contain" />
                <label className="mt-2 block text-sm font-semibold">Опис зображення (необов’язково)<input className={field} maxLength={200} value={image.alt} onChange={(e) => update(product.id, { gallery: product.gallery.map(g => g === image ? { ...g, alt: e.target.value } : g) })} /></label>
                <button type="button" className={`${secondary} mt-3 text-sm`} onClick={() => update(product.id, { gallery: product.gallery.filter(g => g !== image) })}>Прибрати зображення</button>
              </div>)}
              {product.gallery.filter(image => image.src).length < MAX_PREVIEW_IMAGES && <label className="block text-sm font-semibold text-purple-800">
                Додати PNG для перегляду
                <input type="file" multiple accept="image/png,.png" className="mt-2 block max-w-full text-sm"
                  onChange={event => {
                    const files = Array.from(event.target.files ?? []);
                    event.target.value = "";
                    const remaining = MAX_PREVIEW_IMAGES - product.gallery.filter(image => image.src).length;
                    if (files.length > remaining || files.some(file => !/\.png$/i.test(file.name))) {
                      setMessage(`Оберіть до ${remaining} файлів PNG.`); return;
                    }
                    if (files.length) void uploadBatch({ templates: [], images: files });
                  }} />
              </label>}
              <label className="flex items-center gap-3 font-semibold"><input type="checkbox" checked={product.active} onChange={(e) => update(product.id, { active: e.target.checked })} /> Показувати на сайті</label>
              <button className="rounded-xl border border-red-200 px-4 py-2 font-semibold text-red-700 hover:bg-red-50" onClick={() => remove(product.id)}>Видалити макет</button>
            </fieldset>}
          </div>
          </div>
        </>}
      </div>
    </main>
  );
}
