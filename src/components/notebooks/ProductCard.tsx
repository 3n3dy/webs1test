import { useState } from "react";
import { Download, ImagePlus, NotebookPen, Tablet, ZoomIn } from "lucide-react";
import type { NotebookProduct } from "../../data/notebooks";
import { getDirectDownloadUrl } from "../../utils/notebookDownloads";
import ProductLightbox from "./ProductLightbox";
import { notebookFiles } from "../../utils/notebookCatalog";

type ProductCardProps = {
  product: NotebookProduct;
  onDownload: (product: NotebookProduct) => void;
  instructions: { ipad: string[]; android: string[] };
};

export default function ProductCard({ product, onDownload, instructions }: ProductCardProps) {
  const [imageIndex, setImageIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [instructionsOpen, setInstructionsOpen] = useState(false);
  const image = product.gallery[imageIndex];
  const files = notebookFiles(product);

  const showPreviousImage = () => {
    setImageIndex((current) => (current - 1 + product.gallery.length) % product.gallery.length);
  };

  const showNextImage = () => {
    setImageIndex((current) => (current + 1) % product.gallery.length);
  };

  return (
    <article className="overflow-hidden rounded-[2rem] border border-purple-100 bg-white shadow-[0_24px_70px_rgba(45,25,75,0.12)]">
      <div className="notebook-product-layout grid">
        <div className="notebook-product-preview relative flex min-h-[240px] items-center justify-center bg-gradient-to-br from-purple-50 via-white to-pink-50 p-5 sm:p-8">
          {image ? <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            className="group relative max-h-[560px] w-full max-w-[360px] overflow-hidden rounded-xl shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple-600"
            aria-label={image.alt ? `Збільшити: ${image.alt}` : `Збільшити зображення ${imageIndex + 1}`}
          >
            <img src={image.src} alt={image.alt} className="block max-h-[560px] w-full object-contain" />
            <span className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-slate-950/75 text-white opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
              <ZoomIn className="h-5 w-5" aria-hidden="true" />
            </span>
          </button> : <div className="flex aspect-[3/4] w-full max-w-[280px] items-center justify-center rounded-2xl border border-purple-100 bg-white/70 text-purple-300" aria-label="Без обкладинки">
            <NotebookPen className="h-20 w-20" aria-hidden="true" />
          </div>}
          {product.gallery.length > 1 && (
            <div className="notebook-gallery-controls absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-full bg-white/95 px-3 py-2 shadow-md">
              <button
                type="button"
                onClick={showPreviousImage}
                className="min-h-9 rounded-full px-3 text-sm font-semibold text-purple-800 hover:bg-purple-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple-600"
                aria-label="Попереднє зображення"
              >
                Попереднє
              </button>
              <span aria-live="polite" className="text-xs font-medium text-slate-600">
                {imageIndex + 1} / {product.gallery.length}
              </span>
              <button
                type="button"
                onClick={showNextImage}
                className="min-h-9 rounded-full px-3 text-sm font-semibold text-purple-800 hover:bg-purple-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple-600"
                aria-label="Наступне зображення"
              >
                Наступне
              </button>
            </div>
          )}
          <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-2 text-xs font-semibold text-purple-900 shadow-sm">
            <ImagePlus className="h-4 w-4" aria-hidden="true" />
            {product.type}
          </span>
        </div>

        <div className="flex min-w-0 flex-col p-[var(--site-card-space)]">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-purple-100 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-purple-900">
              Безкоштовно · тестова версія
            </span>
          </div>
          <h3 className="site-heading font-bold tracking-tight text-slate-950">
            {product.title}
          </h3>
          <p className="mt-4 text-base leading-7 text-slate-600">{product.description}</p>

          <dl className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-purple-50 p-4">
              <dt className="text-xs font-semibold uppercase tracking-wide text-purple-700">Файл</dt>
              <dd className="mt-1 text-sm font-semibold text-slate-900">{product.format}</dd>
            </div>
            <div className="rounded-2xl bg-purple-50 p-4">
              <dt className="text-xs font-semibold uppercase tracking-wide text-purple-700">Орієнтація</dt>
              <dd className="mt-1 text-sm font-semibold text-slate-900">{product.orientation}</dd>
            </div>
          </dl>

          <div className="mt-5">
            <button
              type="button"
              className="flex min-h-12 w-full items-center justify-between rounded-2xl border border-slate-200 px-4 text-left font-semibold text-slate-800 transition hover:border-purple-200 hover:bg-purple-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple-600"
              aria-expanded={instructionsOpen}
              onClick={() => setInstructionsOpen((open) => !open)}
            >
              <span className="flex items-center gap-2">
                <Tablet className="h-4 w-4 text-purple-700" aria-hidden="true" />
                Як встановити та використовувати
              </span>
              <span aria-hidden="true" className="text-xl leading-none text-purple-700">
                {instructionsOpen ? "−" : "+"}
              </span>
            </button>
            {instructionsOpen && (
              <div className="mt-3 grid gap-4 rounded-2xl bg-slate-50 p-4 text-sm leading-6 text-slate-600 sm:grid-cols-2">
                {([['iPad', instructions.ipad], ['Android', instructions.android]] as const).map(([platform, steps]) => (
                  <div key={platform}>
                    <p className="font-semibold text-slate-800">{platform}</p>
                    <ol className="mt-1 list-inside list-decimal space-y-1">
                      {steps.map((step) => <li key={step}>{step}</li>)}
                    </ol>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="mt-6 space-y-2">
            {files.length > 1 && <p className="font-semibold text-slate-800">Файли макета</p>}
            {files.map(file => {
              const url = getDirectDownloadUrl(file.url);
              const external = new URL(url, window.location.origin).origin !== window.location.origin;
              return <a key={file.url} href={url}
                download={external ? undefined : file.name}
                target={external ? "_blank" : undefined}
                rel={external ? "noreferrer" : undefined}
                onClick={() => onDownload(product)}
                className="inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-purple-700 to-fuchsia-600 px-6 py-4 text-center font-bold text-white shadow-lg shadow-purple-900/15 transition hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700">
                <Download className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span className="break-all">{files.length > 1 ? file.name : "Завантажити макет"}</span>
              </a>;
            })}
          </div>
          <p className="mt-3 text-center text-xs leading-5 text-slate-500">
            Після завантаження поділіться враженнями у формі нижче.
          </p>
        </div>
      </div>
      {lightboxOpen && image && (
        <ProductLightbox image={image} onClose={() => setLightboxOpen(false)} />
      )}
    </article>
  );
}
