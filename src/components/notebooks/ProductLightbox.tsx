import { useEffect, useRef, useState, type TouchEvent } from "react";
import { createPortal } from "react-dom";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import type { NotebookGalleryImage } from "../../data/notebooks";

type ProductLightboxProps = {
  image: NotebookGalleryImage;
  index: number;
  count: number;
  onPrevious: () => void;
  onNext: () => void;
  onClose: () => void;
};

export default function ProductLightbox({ image, index, count, onPrevious, onNext, onClose }: ProductLightboxProps) {
  const [zoomed, setZoomed] = useState(false);
  const closeButton = useRef<HTMLButtonElement>(null);
  const touchStart = useRef<{ x: number; y: number; scrollLeft: number; atLeft: boolean; atRight: boolean } | null>(null);

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    if (event.touches.length !== 1) {
      touchStart.current = null;
      return;
    }
    const touch = event.touches[0];
    const viewport = event.currentTarget;
    touchStart.current = {
      x: touch.clientX,
      y: touch.clientY,
      scrollLeft: viewport.scrollLeft,
      atLeft: viewport.scrollLeft <= 1,
      atRight: viewport.scrollLeft + viewport.clientWidth >= viewport.scrollWidth - 1,
    };
  };

  const handleTouchMove = (event: TouchEvent<HTMLDivElement>) => {
    const start = touchStart.current;
    if (!zoomed || !start || event.touches.length !== 1) return;
    const touch = event.touches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) > Math.abs(dy) * 1.3) {
      event.currentTarget.scrollLeft = start.scrollLeft - dx;
    }
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start || count < 2 || !event.changedTouches.length) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy) * 1.3) return;
    // When zoomed, pan the image until the edge before changing pages.
    if (zoomed && !(dx > 0 ? start.atLeft : start.atRight)) return;
    if (dx < 0) onNext();
    else onPrevious();
  };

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

  useEffect(() => {
    const handleArrowKey = (event: KeyboardEvent) => {
      if (count < 2) return;
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        if (event.key === "ArrowLeft") onPrevious();
        else onNext();
      }
    };
    window.addEventListener("keydown", handleArrowKey);
    return () => window.removeEventListener("keydown", handleArrowKey);
  }, [count, onPrevious, onNext]);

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
          {count > 1 && (
            <div className="mr-auto flex items-center gap-2">
              <button type="button" onClick={onPrevious} aria-label="Попереднє зображення"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-purple-700/85 text-white hover:bg-purple-800 focus-visible:outline-2 focus-visible:outline-purple-700">
                <ArrowLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <span className="text-sm text-slate-600" aria-live="polite">{index + 1} / {count}</span>
              <button type="button" onClick={onNext} aria-label="Наступне зображення"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-purple-700/85 text-white hover:bg-purple-800 focus-visible:outline-2 focus-visible:outline-purple-700">
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          )}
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
        <div
          key={index}
          className="min-h-0 overflow-auto p-3 sm:p-6"
          style={{ touchAction: "pan-y pinch-zoom" }}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={() => { touchStart.current = null; }}
        >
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
