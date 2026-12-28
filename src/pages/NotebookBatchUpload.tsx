import { useState } from "react";
import { MAX_NOTEBOOK_FILES, MAX_PREVIEW_IMAGES } from "../utils/notebookCatalog";

export type NotebookBatch = { templates: File[]; images: File[] };

export default function NotebookBatchUpload({ onUpload, disabled }: {
  onUpload: (batch: NotebookBatch) => Promise<boolean>; disabled: boolean;
}) {
  const [files, setFiles] = useState<File[]>([]);
  const [error, setError] = useState("");
  const [pngTemplates, setPngTemplates] = useState(false);
  const isTemplate = (file: File) => /\.pdf$/i.test(file.name) || (pngTemplates && /\.png$/i.test(file.name));
  const templates = files.filter(isTemplate);
  const images = files.filter(file => !isTemplate(file));

  const select = (selected: File[]) => {
    setFiles([]); setError("");
    if (selected.some(file => !/\.(pdf|png|jpe?g|webp)$/i.test(file.name) || file.size > 15 * 1024 * 1024 || !file.size)) {
      setError("Оберіть непорожні PDF, PNG, JPEG або WebP до 15 МБ кожен."); return;
    }
    const templateCount = selected.filter(isTemplate).length;
    if (templateCount > MAX_NOTEBOOK_FILES || selected.length - templateCount > MAX_PREVIEW_IMAGES) {
      setError(`Оберіть до ${MAX_NOTEBOOK_FILES} файлів макета і до ${MAX_PREVIEW_IMAGES} зображень для перегляду.`); return;
    }
    setFiles(selected);
  };

  const submit = async () => {
    setError("");
    if (await onUpload({ templates, images })) setFiles([]);
    else setError("Завантаження не завершено. Перевірте повідомлення у верхній частині панелі.");
  };

  return <div className="space-y-3 rounded-2xl border border-purple-200 bg-purple-50 p-4">
    <h2 className="text-lg font-bold">Завантажити кілька файлів</h2>
    <p className="text-sm text-slate-600">Усі файли макета додадуться до поточного запису каталогу. Окремі записи не створюються.</p>
    <label className="flex items-center gap-2 text-sm">
      <input type="checkbox" checked={pngTemplates} disabled={disabled} onChange={event => {
        setPngTemplates(event.target.checked); setFiles([]); setError("");
      }} /> Вважати PNG файлами макетів
    </label>
    <label className="block text-sm font-semibold text-purple-800">Вибрати файли з комп’ютера
      <input type="file" multiple accept=".pdf,.png,.jpg,.jpeg,.webp,application/pdf,image/png,image/jpeg,image/webp"
        disabled={disabled} className="mt-2 block max-w-full text-sm"
        onChange={event => { select(Array.from(event.target.files ?? [])); event.target.value = ""; }} />
    </label>
    {files.length > 0 && <div className="space-y-2">
      {templates.map((file, index) => <p key={`template-${index}`} className="break-all text-sm">Макет · {file.name}</p>)}
      {images.map((file, index) => <p key={`image-${index}`} className="break-all text-sm">Перегляд · {file.name}</p>)}
      <button type="button" disabled={disabled} onClick={() => void submit()}
        className="rounded-xl bg-purple-700 px-4 py-2 font-semibold text-white disabled:opacity-50">Завантажити вибране</button>
    </div>}
    {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
  </div>;
}
