import { useState } from "react";
import { Plus } from "lucide-react";
import type { NotebookPageContent } from "../../data/notebookPage";

export default function NotebookFaq({ content }: { content: NotebookPageContent["faq"] }) {
  const [openQuestion, setOpenQuestion] = useState<number | null>(0);

  return (
    <section className="site-section bg-white" aria-labelledby="notebook-faq-title">
      <div className="site-shell">
        <div className="site-section-heading text-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-purple-700">{content.label}</p>
          <h2 id="notebook-faq-title" className="site-heading mt-2 font-bold tracking-tight text-slate-950">{content.title}</h2>
        </div>
        <div className="mx-auto max-w-3xl divide-y divide-slate-200 border-y border-slate-200">
          {content.items.map(({ question, answer }, index) => {
            const isOpen = openQuestion === index;
            const answerId = `notebook-faq-answer-${index}`;
            return (
              <article key={index} className="py-2">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setOpenQuestion(isOpen ? null : index)}
                    className="flex min-h-16 w-full items-center justify-between gap-5 py-4 text-left text-base font-semibold text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple-600 sm:text-lg"
                  >
                    {question}
                    <Plus className={`h-5 w-5 shrink-0 text-purple-700 transition-transform ${isOpen ? "rotate-45" : ""}`} aria-hidden="true" />
                  </button>
                </h3>
                {isOpen && (
                  <div id={answerId} className="max-w-2xl pb-5 pr-9 text-sm leading-7 text-slate-600 sm:text-base">
                    {answer}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
