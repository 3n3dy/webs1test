import { useState } from "react";
import { MAX_PREVIEW_IMAGES } from "../utils/notebookCatalog";

export type UploadGroup = { template?: File; images: File[] };

const stem = (name: string) => name.replace(/\.[^.]+$/, "").toLowerCase();
const isPdf = (file: File) => /\.pdf$/i.test(file.name);

export default function NotebookBatchUpload({ onUpload, disabled }: {
  onUpload: (groups: UploadGroup[]) => Promise<boolean>; disabled: boolean;
}) {
  const [files, setFiles] = useState<File[]>([]);
  const [assignments, setAssignments] = useState<Record<number, number>>({});
  const [error, setError] = useState("");
  const [pngTemplates, setPngTemplates] = useState(false);
  const isTemplate = (file: File) => isPdf(file) || (pngTemplates && /\.png$/i.test(file.name));
  const templates = files.filter(isTemplate);
  const images = files.filter(file => !isTemplate(file));

  const select = (selected: File[]) => {
    setError("");
    setFiles([]); setAssignments({});
    if (selected.some(file => !/\.(pdf|png|jpe?g|webp)$/i.test(file.name) || file.size > 15 * 1024 * 1024 || !file.size)) {
      setError("Оберіть непорожні PDF, PNG, JPEG або WebP до 15 МБ кожен."); return;
    }
    const selectedPdfs = selected.filter(isTemplate);
    if (selectedPdfs.length > 12 || selected.length > 144) { setError("Завантажуйте до 12 макетів за раз."); return; }
    const mapping: Record<number, number> = {};
    selected.filter(file => !isTemplate(file)).forEach((image, index) => {
      const match = selectedPdfs.findIndex(pdf => stem(image.name) === stem(pdf.name) || stem(image.name).startsWith(stem(pdf.name) + "-"));
      mapping[index] = selectedPdfs.length <= 1 ? 0 : match;
    });
    setFiles(selected); setAssignments(mapping);
  };

  const submit = async () => {
    if (images.some((_, index) => (assignments[index] ?? -1) < 0)) {
      setError("Виберіть макет для кожного зображення."); return;
    }
    const groups: UploadGroup[] = templates.length ? templates.map(template => ({ template, images: [] })) : [{ images: [] }];
    images.forEach((image, index) => groups[assignments[index] ?? 0]?.images.push(image));
    if (groups.some(group => group.images.length > MAX_PREVIEW_IMAGES)) { setError("До одного макета можна додати до 3 зображень."); return; }
    setError("");
    if (await onUpload(groups)) { setFiles([]); setAssignments({}); }
    else setError("Завантаження не завершено. Перевірте повідомлення у верхній частині панелі.");
  };

  return <div className="space-y-3 rounded-2xl border border-purple-200 bg-purple-50 p-4">
    <h2 className="text-lg font-bold">Завантажити кілька файлів</h2>
    <p className="text-sm text-slate-600">Оберіть файли разом. Один файл макета замінить поточний. Кілька створять окремі чернетки. Інші зображення додадуться до галереї.</p>
    <label className="flex items-center gap-2 text-sm">
      <input type="checkbox" checked={pngTemplates} disabled={disabled} onChange={event => {
        setPngTemplates(event.target.checked); setFiles([]); setAssignments({}); setError("");
      }} /> Вважати PNG файлами макетів
    </label>
    <label className="block text-sm font-semibold text-purple-800">Вибрати файли з комп’ютера
      <input type="file" multiple accept=".pdf,.png,.jpg,.jpeg,.webp,application/pdf,image/png,image/jpeg,image/webp"
        disabled={disabled} className="mt-2 block max-w-full text-sm"
        onChange={event => { select(Array.from(event.target.files ?? [])); event.target.value = ""; }} />
    </label>
    {files.length > 0 && <div className="space-y-2">
      {templates.map((file, index) => <p key={index} className="break-all text-sm">Макет · {file.name}</p>)}
      {images.map((file, index) => <label key={index} className="block break-all text-sm">
        {file.name}
        {templates.length > 1 && <select value={assignments[index] ?? -1} disabled={disabled}
          className="mt-1 block w-full rounded-lg border border-slate-300 bg-white p-2"
          onChange={event => setAssignments(old => ({ ...old, [index]: Number(event.target.value) }))}>
          <option value={-1}>Оберіть макет</option>
          {templates.map((template, i) => <option key={i} value={i}>{template.name}</option>)}
        </select>}
      </label>)}
      <button type="button" disabled={disabled} onClick={() => void submit()}
        className="rounded-xl bg-purple-700 px-4 py-2 font-semibold text-white disabled:opacity-50">Завантажити вибране</button>
    </div>}
    {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
  </div>;
}
