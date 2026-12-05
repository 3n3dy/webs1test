import { Check, CloudDownload, FileDown, PencilLine } from "lucide-react";
import { notebookApps } from "../../data/notebooks";

const steps = [
  {
    icon: Check,
    title: "Оберіть макет",
    description: "Знайдіть сторінку чи блокнот, який пасує до вашого способу планувати.",
  },
  {
    icon: FileDown,
    title: "Завантажте файл",
    description: "PDF одразу збережеться на планшеті або комп’ютері.",
  },
  {
    icon: PencilLine,
    title: "Імпортуйте й пишіть",
    description: "Відкрийте файл у застосунку для нотаток і заповнюйте стилусом.",
  },
];

export default function CompatibilityGuide() {
  return (
    <section className="bg-white py-20 sm:py-24" aria-labelledby="how-it-works-title">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-purple-700">Просто почати</p>
          <h2 id="how-it-works-title" className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Як це працює
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-600">Потрібні лише файл, застосунок для нотаток і стилус.</p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {steps.map(({ icon: Icon, title, description }) => (
            <article key={title} className="rounded-[1.75rem] border border-purple-100 bg-gradient-to-b from-purple-50/80 to-white p-6 sm:p-7">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-100 text-purple-800">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-xl font-bold text-slate-900">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
            </article>
          ))}
        </div>

        <div className="mt-10 rounded-[1.75rem] bg-slate-950 p-6 text-white sm:p-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-purple-200">
                <CloudDownload className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-bold">Працює на планшеті й комп’ютері</h3>
                <p className="mt-1 max-w-xl text-sm leading-6 text-slate-300">
                  PDF можна відкрити у застосунку для нотаток або переглянути у звичайному PDF-рідері.
                </p>
              </div>
            </div>
            <ul className="flex flex-wrap gap-2" aria-label="Підтримувані платформи та застосунки">
              {notebookApps.map((app) => (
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
