import { useEffect, useState } from "react";
import { Maximize2, X } from "lucide-react";
import type { NotebookGalleryImage } from "../../data/notebooks";

type ProductLightboxProps = {
  image: NotebookGalleryImage;
  onClose: () => void;
};

export default function ProductLightbox({ image, onClose }: ProductLightboxProps) {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      role="presentation"
      className="fixed inset-0 z-[500] flex items-center justify-center bg-slate-950/90 p-3 backdrop-blur-sm sm:p-8"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Перегляд макета"
        className="relative flex h-full max-h-[92vh] w-full max-w-6xl flex-col items-center justify-center"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="absolute right-0 top-0 z-10 flex gap-2">
          <button
            type="button"
            onClick={() => setZoomed((value) => !value)}
            className="flex min-h-11 items-center gap-2 rounded-full bg-white/10 px-4 text-sm font-semibold text-white transition hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            aria-label={zoomed ? "Зменшити зображення" : "Збільшити зображення"}
          >
            <Maximize2 className="h-4 w-4" aria-hidden="true" />
            {zoomed ? "Вписати" : "Збільшити"}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            aria-label="Закрити перегляд"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <div className="h-full w-full overflow-auto rounded-2xl bg-white p-3 pt-16 sm:p-6 sm:pt-16">
          <img
            src={image.src}
            alt={image.alt}
            className={`mx-auto h-auto transition-transform duration-200 ${
              zoomed ? "w-auto max-w-none" : "max-h-full max-w-full object-contain"
            }`}
          />
        </div>
      </div>
    </div>
  );
}
