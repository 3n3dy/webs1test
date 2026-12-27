import { useState } from "react";

export type UploadGroup = { pdf?: File; images: File[] };

const stem = (name: string) => name.replace(/\.[^.]+$/, "").toLowerCase();
const isPdf = (file: File) => /\.pdf$/i.test(file.name);

export default function NotebookBatchUpload({ onUpload, disabled }: {
  onUpload: (groups: UploadGroup[]) => Promise<boolean>; disabled: boolean;
}) {
  const [files, setFiles] = useState<File[]>([]);
  const [assignments, setAssignments] = useState<Record<number, number>>({});
  const [error, setError] = useState("");
  const pdfs = files.filter(isPdf);
  const images = files.filter(file => !isPdf(file));

  const select = (selected: File[]) => {
    setError("");
    setFiles([]); setAssignments({});
    if (selected.some(file => !/\.(pdf|png|jpe?g|webp)$/i.test(file.name) || file.size > 15 * 1024 * 1024 || !file.size)) {
      setError("Оберіть непорожні PDF, PNG, JPEG або WebP до 15 МБ кожен."); return;
    }
    const selectedPdfs = selected.filter(isPdf);
    if (selectedPdfs.length > 12 || selected.length > 144) { setError("Завантажуйте до 12 PDF за раз."); return; }
    const mapping: Record<number, number> = {};
    selected.filter(file => !isPdf(file)).forEach((image, index) => {
      const match = selectedPdfs.findIndex(pdf => stem(image.name) === stem(pdf.name) || stem(image.name).startsWith(stem(pdf.name) + "-"));
      mapping[index] = selectedPdfs.length <= 1 ? 0 : match;
    });
    setFiles(selected); setAssignments(mapping);
  };

  const submit = async () => {
    if (images.some((_, index) => (assignments[index] ?? -1) < 0)) {
      setError("Виберіть PDF для кожного зображення."); return;
    }
    const groups: UploadGroup[] = pdfs.length ? pdfs.map(pdf => ({ pdf, images: [] })) : [{ images: [] }];
    images.forEach((image, index) => groups[assignments[index] ?? 0]?.images.push(image));
    if (groups.some(group => group.images.length > 12)) { setError("До одного макета можна додати до 12 зображень."); return; }
    setError("");
    if (await onUpload(groups)) { setFiles([]); setAssignments({}); }
    else setError("Завантаження не завершено. Перевірте повідомлення у верхній частині панелі.");
  };

  return <div className="space-y-3 rounded-2xl border border-purple-200 bg-purple-50 p-4">
    <h2 className="text-lg font-bold">Завантажити кілька файлів</h2>
    <p className="text-sm text-slate-600">Оберіть PDF та зображення разом. Один PDF замінить PDF поточного макета. Кілька PDF створять окремі чернетки. Зображення додадуться до галереї.</p>
    <label className="block text-sm font-semibold text-purple-800">Вибрати файли з комп’ютера
      <input type="file" multiple accept=".pdf,.png,.jpg,.jpeg,.webp,application/pdf,image/png,image/jpeg,image/webp"
        disabled={disabled} className="mt-2 block max-w-full text-sm"
        onChange={event => { select(Array.from(event.target.files ?? [])); event.target.value = ""; }} />
    </label>
    {files.length > 0 && <div className="space-y-2">
      {pdfs.map((file, index) => <p key={index} className="break-all text-sm">PDF · {file.name}</p>)}
      {images.map((file, index) => <label key={index} className="block break-all text-sm">
        {file.name}
        {pdfs.length > 1 && <select value={assignments[index] ?? -1} disabled={disabled}
          className="mt-1 block w-full rounded-lg border border-slate-300 bg-white p-2"
          onChange={event => setAssignments(old => ({ ...old, [index]: Number(event.target.value) }))}>
          <option value={-1}>Оберіть PDF</option>
          {pdfs.map((pdf, i) => <option key={i} value={i}>{pdf.name}</option>)}
        </select>}
      </label>)}
      <button type="button" disabled={disabled} onClick={() => void submit()}
        className="rounded-xl bg-purple-700 px-4 py-2 font-semibold text-white disabled:opacity-50">Завантажити вибране</button>
    </div>}
    {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
  </div>;
}
