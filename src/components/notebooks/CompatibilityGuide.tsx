import { Check, CloudDownload, FileDown, PencilLine } from "lucide-react";
import type { NotebookPageContent } from "../../data/notebookPage";

const stepIcons = [Check, FileDown, PencilLine];

export default function CompatibilityGuide({ content }: { content: NotebookPageContent["guide"] }) {
  return (
    <section className="bg-white py-20 sm:py-24" aria-labelledby="how-it-works-title">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-purple-700">{content.label}</p>
          <h2 id="how-it-works-title" className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            {content.title}
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-600">{content.description}</p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {content.steps.map(({ title, description }, index) => {
            const Icon = stepIcons[index % stepIcons.length];
            return (
            <article key={index} className="rounded-[1.75rem] border border-purple-100 bg-gradient-to-b from-purple-50/80 to-white p-6 sm:p-7">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-100 text-purple-800">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-xl font-bold text-slate-900">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
            </article>
          ); })}
        </div>

        <div className="mt-10 rounded-[1.75rem] bg-slate-950 p-6 text-white sm:p-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-purple-200">
                <CloudDownload className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-bold">{content.platformTitle}</h3>
                <p className="mt-1 max-w-xl text-sm leading-6 text-slate-300">
                  {content.platformDescription}
                </p>
              </div>
            </div>
            <ul className="flex flex-wrap gap-2" aria-label="Підтримувані платформи та застосунки">
              {content.apps.map((app) => (
                <li key={app} className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-100">
                  {app}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
