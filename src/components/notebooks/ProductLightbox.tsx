import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Maximize2, X } from "lucide-react";
import type { NotebookGalleryImage } from "../../data/notebooks";

type ProductLightboxProps = {
  image: NotebookGalleryImage;
  onClose: () => void;
};

export default function ProductLightbox({ image, onClose }: ProductLightboxProps) {
  const [zoomed, setZoomed] = useState(false);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus();
    };
  }, [onClose]);

  return createPortal(
    <div
      role="presentation"
      className="fixed inset-0 z-[500] flex items-center justify-center bg-slate-950/90 p-3 backdrop-blur-sm sm:p-8"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Перегляд макета"
        className="flex max-h-[90dvh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl bg-white shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex shrink-0 items-center justify-end gap-2 border-b border-slate-200 bg-white px-3 py-2 sm:px-5">
          <button
            type="button"
            onClick={() => setZoomed((value) => !value)}
            className="flex min-h-11 items-center gap-2 rounded-xl bg-purple-100 px-3 text-sm font-semibold text-purple-900 hover:bg-purple-200 focus-visible:outline-2 focus-visible:outline-purple-700"
            aria-label={zoomed ? "Зменшити зображення" : "Збільшити зображення"}
          >
            <Maximize2 className="h-4 w-4" aria-hidden="true" />
            {zoomed ? "Вписати" : "Збільшити"}
          </button>
          <button
            ref={closeButton}
            type="button"
            onClick={onClose}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-white hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700"
            aria-label="Закрити перегляд"
          >
            <X className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
        <div className="min-h-0 overflow-auto p-3 sm:p-6">
          <img
            src={image.src}
            alt={image.alt}
            className={zoomed ? "mx-auto block h-auto w-auto max-w-none" : "mx-auto block max-h-[calc(90dvh-6rem)] max-w-full object-contain"}
          />
        </div>
      </div>
    </div>,
    document.body,
  );
}
