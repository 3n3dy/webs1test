import { Check, FileDown, PencilLine, Printer } from "lucide-react";
import type { NotebookPageContent } from "../../data/notebookPage";

const stepIcons = [Check, FileDown, PencilLine];
const card = "notebook-guide-card min-w-0 rounded-2xl border border-purple-100 bg-gradient-to-b from-purple-50/80 to-white p-3 sm:p-5";
const iconStyle = "flex h-9 w-9 items-center justify-center rounded-xl bg-purple-100 text-purple-800";

export default function CompatibilityGuide({ content }: { content: NotebookPageContent["guide"] }) {
  return (
    <section className="notebook-guide bg-white" aria-labelledby="how-it-works-title">
      <div className="notebook-guide-inner mx-auto w-full max-w-6xl px-4 sm:px-8 lg:px-10">
        <div className="notebook-guide-heading mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-purple-700">{content.label}</p>
          <h2 id="how-it-works-title" className="notebook-guide-title font-bold tracking-tight text-slate-950">
            {content.title}
          </h2>
          <p className="mt-1.5 text-sm leading-5 text-slate-600 sm:text-base">{content.description}</p>
        </div>

        <div className="notebook-guide-grid grid grid-cols-2">
          {content.steps.map(({ title, description }, index) => {
            const Icon = stepIcons[index % stepIcons.length];
            return <article key={index} className={card}>
              <span className={iconStyle}><Icon className="h-5 w-5" aria-hidden="true" /></span>
              <h3 className="notebook-guide-card-title font-bold leading-snug text-slate-900">{title}</h3>
              <p className="mt-1.5 text-sm leading-5 text-slate-600">{description}</p>
            </article>;
          })}
          <article className={card}>
            <span className={iconStyle}><Printer className="h-5 w-5" aria-hidden="true" /></span>
            <h3 className="notebook-guide-card-title font-bold leading-snug text-slate-900">{content.print.title}</h3>
            <p className="mt-1.5 text-sm leading-5 text-slate-600">{content.print.description}</p>
            <p className="mt-2 text-sm leading-5 text-slate-600">{content.print.note}</p>
          </article>
        </div>

        <div className="notebook-guide-platform rounded-2xl border border-purple-200 bg-purple-50/60">
          <div className="grid gap-3 md:grid-cols-2">
            <div>
              <h3 className="font-bold text-slate-950">{content.platformTitle}</h3>
              <p className="mt-1.5 text-sm leading-5 text-slate-600">{content.platformDescription}</p>
            </div>
            <div>
              <ul className="flex flex-wrap gap-2" aria-label="Підтримувані платформи">
                {content.apps.map((app, index) => <li key={index} className="rounded-lg border border-purple-200 bg-white px-3 py-1.5 text-xs font-semibold text-purple-900">{app}</li>)}
              </ul>
              <p className="mt-1.5 text-sm leading-5 text-slate-600">{content.platformNote}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
