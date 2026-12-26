import { Check, FileDown, PencilLine, Printer } from "lucide-react";
import type { NotebookPageContent } from "../../data/notebookPage";

const stepIcons = [Check, FileDown, PencilLine];

export default function CompatibilityGuide({ content }: { content: NotebookPageContent["guide"] }) {
  return (
    <section className="bg-white py-20 sm:py-24" aria-labelledby="how-it-works-title">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-purple-700">{content.label}</p>
          <h2 id="how-it-works-title" className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            {content.title}
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-600">{content.description}</p>
        </div>

        <div className="mt-12 grid items-start gap-4 lg:grid-cols-[minmax(0,3fr)_minmax(220px,1fr)]">
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-3">
              {content.steps.map(({ title, description }, index) => {
                const Icon = stepIcons[index % stepIcons.length];
                return <article key={index} className="rounded-[1.75rem] border border-purple-100 bg-gradient-to-b from-purple-50/80 to-white p-6 sm:p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-100 text-purple-800">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-xl font-bold text-slate-900">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
                </article>;
              })}
            </div>

            <div className="rounded-[1.75rem] border border-purple-200 bg-purple-50/60 p-6 sm:p-7">
              <div className="grid gap-5 md:grid-cols-[1fr_0.8fr]">
                <div>
                  <h3 className="font-bold text-slate-950">{content.platformTitle}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{content.platformDescription}</p>
                </div>
                <div>
                  <ul className="flex flex-wrap gap-2" aria-label="Підтримувані платформи">
                    {content.apps.map((app, index) => <li key={index} className="rounded-lg border border-purple-200 bg-white px-3 py-1.5 text-xs font-semibold text-purple-900">{app}</li>)}
                  </ul>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{content.platformNote}</p>
                </div>
              </div>
            </div>
          </div>

          <aside className="rounded-[1.75rem] border border-purple-200 bg-purple-50/60 p-6 sm:p-7">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-100 text-purple-800">
              <Printer className="h-6 w-6" aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-xl font-bold text-slate-950">{content.print.title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{content.print.description}</p>
            <p className="mt-3 text-sm leading-6 text-slate-600">{content.print.note}</p>
          </aside>
        </div>
      </div>
    </section>
  );
}
