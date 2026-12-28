import { useEffect, useState } from "react";
import "../components/notebooks/notebookIntro.css";
import { ArrowDown, ArrowLeft, Download, LogIn, Sparkles } from "lucide-react";
import { notebooks } from "../data/notebooks";
import { defaultNotebookPage, type NotebookPageContent } from "../data/notebookPage";
import CompatibilityGuide from "../components/notebooks/CompatibilityGuide";
import FeedbackForm from "../components/notebooks/FeedbackForm";
import NotebookFaq from "../components/notebooks/NotebookFaq";
import ProductCard from "../components/notebooks/ProductCard";
import { logNotebookDownload } from "../utils/notebookDownloads";
import type { NotebookProduct } from "../data/notebooks";

export default function NotebooksPage() {
  const [notice, setNotice] = useState("");
  const [products, setProducts] = useState<NotebookProduct[] | null>(null);
  const [catalogError, setCatalogError] = useState(false);
  const [page, setPage] = useState<NotebookPageContent>(defaultNotebookPage);
  useEffect(() => {
    const controller = new AbortController();
    void fetch("/api/notebooks/page", { signal: controller.signal })
      .then(response => response.ok ? response.json() : null)
      .then((data: { page?: NotebookPageContent } | null) => { if (data?.page) setPage(data.page); })
      .catch(() => { /* Keep the default page when the endpoint is unavailable. */ });
    return () => controller.abort();
  }, []);
  useEffect(() => {
    const controller = new AbortController();
    void fetch("/api/notebooks/catalog", { signal: controller.signal })
      .then((response) => response.ok ? response.json() : null)
      .then((data: { products?: NotebookProduct[] } | null) => {
        if (!Array.isArray(data?.products)) throw new Error("Catalog unavailable");
        setProducts(data.products);
      }).catch(() => {
        if (controller.signal.aborted) return;
        if (import.meta.env.DEV) setProducts(notebooks);
        else setCatalogError(true);
      });
    return () => controller.abort();
  }, []);
  const availableProducts = (products ?? []).filter((product) => product.active);

  const handleDownload = (product: NotebookProduct) => {
    logNotebookDownload(product);
    setNotice(`Завантаження «${product.title}» розпочалося. Будемо раді вашому відгуку нижче.`);
    window.setTimeout(() => setNotice(""), 6000);
  };

  return (
    <main className="site-page min-h-screen bg-white font-[Inter,system-ui,sans-serif] text-slate-950">
      <div className="notebook-intro">
      <section className="notebook-hero relative isolate overflow-hidden bg-[#211437] text-white">
        <div aria-hidden="true" className="absolute -right-36 -top-48 -z-10 h-[34rem] w-[34rem] rounded-full bg-fuchsia-600/25 blur-3xl" />
        <div aria-hidden="true" className="absolute -bottom-64 left-0 -z-10 h-[34rem] w-[34rem] rounded-full bg-violet-600/25 blur-3xl" />
        <div className="notebook-hero-inner site-shell">
          <div className="notebook-hero-layout">
            <p className="notebook-hero-label inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-purple-100">
              <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
              {page.hero.label}
            </p>
            <a href="/notebooks-admin" className="notebook-hero-login inline-flex min-h-11 items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 text-sm font-semibold text-white transition hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">
              <LogIn className="h-4 w-4" aria-hidden="true" />
              Ввійти
            </a>
            <a href="/" className="notebook-hero-home inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-4 text-sm font-semibold text-white/90 transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              На головну ЗВИЧАЇКИ
            </a>
            <h1 className="notebook-hero-title font-extrabold tracking-tight">{page.hero.title}</h1>
            <p className="notebook-hero-description max-w-2xl text-purple-100/85">{page.hero.description}</p>
            <div className="notebook-hero-actions">
              {page.hero.button.trim() && <button
                type="button"
                onClick={() => document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" })}
                className="notebook-hero-button inline-flex min-h-11 items-center justify-center gap-3 rounded-2xl bg-white px-6 py-3 font-bold text-purple-950 shadow-lg transition hover:-translate-y-0.5 hover:bg-purple-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Download className="h-5 w-5 shrink-0" aria-hidden="true" />
                {page.hero.button}
                <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>}
              <p className="notebook-hero-note text-sm text-purple-100/70">{page.hero.note}</p>
            </div>
          </div>
        </div>
      </section>

      <CompatibilityGuide content={page.guide} />
      </div>

      <section id="catalog" className="site-section scroll-mt-8 bg-gradient-to-b from-[#f8f5fc] to-white" aria-labelledby="catalog-title">
        <div className="site-shell">
          <div className="site-section-heading mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-purple-700">{page.catalog.label}</p>
            <h2 id="catalog-title" className="site-heading mt-2 font-bold tracking-tight text-slate-950">{page.catalog.title}</h2>
            <p className="mt-2 text-base leading-7 text-slate-600">{page.catalog.description}</p>
          </div>

          <div className="grid gap-[var(--site-gap)]">
            {availableProducts.map((product) => (
              <ProductCard key={product.id} product={product} onDownload={handleDownload} instructions={page.instructions} />
            ))}
            {catalogError && <p role="alert" className="rounded-3xl bg-white p-10 text-center text-slate-600">Не вдалося завантажити каталог. Спробуйте оновити сторінку.</p>}
            {!products && !catalogError && <p className="text-center text-slate-600">Завантаження каталогу…</p>}
            {products && availableProducts.length === 0 && (
              <p className="rounded-3xl border border-dashed border-purple-200 bg-white p-10 text-center text-slate-600">{page.catalog.empty}</p>
            )}
          </div>
        </div>
      </section>

      <section className="site-section bg-purple-50" aria-labelledby="feedback-title">
        <div className="site-shell grid items-start gap-[var(--site-gap)] lg:grid-cols-[0.8fr_1.2fr]">
          <div className="md:sticky md:top-10">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-purple-700">{page.feedback.label}</p>
            <h2 id="feedback-title" className="site-heading mt-2 font-bold tracking-tight text-slate-950">{page.feedback.title}</h2>
            <p className="mt-5 text-base leading-7 text-slate-600">{page.feedback.description}</p>
            <p className="mt-4 text-sm leading-6 text-slate-500">{page.feedback.privacy}</p>
          </div>
          <FeedbackForm />
        </div>
      </section>

      <NotebookFaq content={page.faq} />

      <footer className="bg-[#211437] px-5 py-8 text-center text-sm text-purple-100/75 sm:px-8">
        <a href="/" className="inline-flex min-h-11 items-center rounded-lg px-3 font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">Повернутися на головну</a>
        <p className="mt-3">© {new Date().getFullYear()} ЗВИЧАЇКА · <a className="underline underline-offset-4 hover:text-white" href="/privacy">Політика конфіденційності</a> · <a className="underline underline-offset-4 hover:text-white" href="/notebooks-admin">Керування блокнотами</a></p>
      </footer>

      <p className="sr-only" role="status" aria-live="polite">{notice}</p>
    </main>
  );
}
