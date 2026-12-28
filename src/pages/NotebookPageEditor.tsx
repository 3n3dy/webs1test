import { useEffect, useState } from "react";
import { defaultNotebookPage, type NotebookPageContent } from "../data/notebookPage";

const labels: Record<string, string> = {
  hero: "Перший екран", guide: "Як це працює", catalog: "Каталог", feedback: "Відгуки",
  faq: "Часті запитання", instructions: "Інструкції до макетів", label: "Надпис",
  title: "Заголовок", description: "Опис", button: "Текст кнопки", note: "Примітка",
  steps: "Кроки", platformTitle: "Заголовок сумісності", platformDescription: "Опис сумісності",
  platformNote: "Примітка сумісності", print: "Друк", apps: "Платформи", empty: "Повідомлення порожнього каталогу", privacy: "Примітка про дані",
  items: "Запитання", question: "Запитання", answer: "Відповідь", ipad: "iPad", android: "Android",
};
const field = "mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900";
const secondary = "rounded-xl border border-slate-300 bg-white px-3 py-2 font-semibold text-slate-700";

function newItem(path: string[]): unknown {
  const key = path[path.length - 1];
  if (key === "steps") return { title: "", description: "" };
  if (key === "items") return { question: "", answer: "" };
  return "";
}

function EditorField({ value, path, change }: {
  value: unknown; path: string[]; change: (path: string[], value: unknown) => void;
}) {
  const key = path[path.length - 1];
  const label = labels[key] ?? (/^\d+$/.test(key) ? `Елемент ${Number(key) + 1}` : key);
  if (typeof value === "string") return (
    <label className="block text-sm font-semibold">{label}
      <textarea className={field} rows={value.length > 100 ? 4 : 2} maxLength={3000}
        value={value} onChange={e => change(path, e.target.value)} />
    </label>
  );
  if (Array.isArray(value)) return (
    <div className="space-y-3">
      <h3 className="font-bold">{label}</h3>
      {value.map((item, index) => <div key={index} className="space-y-3 rounded-xl border border-slate-200 p-3">
        <EditorField value={item} path={[...path, String(index)]} change={change} />
        <button type="button" className={secondary} onClick={() => change(path, value.filter((_, i) => i !== index))}>Прибрати</button>
      </div>)}
      <button type="button" className={secondary} onClick={() => change(path, [...value, newItem(path)])}>Додати елемент</button>
    </div>
  );
  if (value && typeof value === "object") return (
    <div className="space-y-4">
      {Object.entries(value).map(([name, child]) => <EditorField key={name} value={child} path={[...path, name]} change={change} />)}
    </div>
  );
  return null;
}

export default function NotebookPageEditor({ onDirty }: { onDirty: (dirty: boolean) => void }) {
  const [page, setPage] = useState<NotebookPageContent>(defaultNotebookPage);
  const [revision, setRevision] = useState("");
  const [section, setSection] = useState<keyof NotebookPageContent>("hero");
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    let active = true;
    void fetch("/api/notebooks/admin/page").then(async response => {
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      if (active) { setPage(data.page); setRevision(data.revision); }
    }).catch(() => { if (active) setMessage("Не вдалося завантажити сторінку. Оновіть браузер."); });
    return () => { active = false; };
  }, []);

  const change = (path: string[], value: unknown) => {
    const next = structuredClone(page);
    let target = next as unknown as Record<string, unknown>;
    for (const part of path.slice(0, -1)) target = target[part] as Record<string, unknown>;
    target[path[path.length - 1]] = value;
    setPage(next); setDirty(true); onDirty(true); setMessage("");
  };

  const save = async () => {
    setBusy(true); setMessage("");
    try {
      const response = await fetch("/api/notebooks/admin/page", {
        method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ page, revision }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Не вдалося зберегти");
      setRevision(data.revision); setDirty(false); onDirty(false); setMessage("Зміни сторінки опубліковано.");
    } catch (error) { setMessage(error instanceof Error ? error.message : "Не вдалося зберегти"); }
    finally { setBusy(false); }
  };

  return <div className="mt-6 space-y-5">
    <div className="flex flex-wrap items-center gap-3">
      <button type="button" disabled={!dirty || busy || !revision} onClick={save}
        className="rounded-xl bg-purple-700 px-4 py-2 font-semibold text-white disabled:opacity-50">Зберегти сторінку</button>
      <span className="text-sm">{dirty ? "Є незбережені зміни" : "Усі зміни збережено"}</span>
      <a href="/notebooks" target="_blank" rel="noreferrer" className="text-sm text-purple-700 underline">Переглянути сайт</a>
    </div>
    <p className="text-sm text-slate-600">Текстові поля можна залишати порожніми.</p>
    {message && <p role="status" className="rounded-xl bg-white p-3">{message}</p>}
    <div className="flex flex-wrap gap-2">
      {(Object.keys(page) as (keyof NotebookPageContent)[]).map(key => <button key={key} type="button"
        className={section === key ? "rounded-xl bg-purple-100 px-3 py-2 font-semibold text-purple-900" : secondary}
        onClick={() => setSection(key)}>{labels[key]}</button>)}
    </div>
    <fieldset disabled={busy || !revision} className="rounded-2xl bg-white p-5 shadow-sm sm:p-7">
      <legend className="sr-only">{labels[section]}</legend>
      <EditorField value={page[section]} path={[section]} change={change} />
    </fieldset>
  </div>;
}
