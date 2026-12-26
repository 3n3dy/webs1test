import { defaultNotebookPage, type NotebookPageContent } from "../data/notebookPage";
import { notebookApps } from "../data/notebooks";
import type { NotebookEnv } from "./notebooks";

// Supply new guide fields for catalogs saved before the print guide was added.
function normalizePage(page: NotebookPageContent): NotebookPageContent {
  const guide = page.guide;
  const defaults = defaultNotebookPage.guide;
  const oldSteps = [
    "PDF одразу збережеться на планшеті або комп’ютері.",
    "Відкрийте файл у застосунку для нотаток і заповнюйте стилусом.",
  ];
  return {
    ...page,
    guide: {
      ...guide,
      steps: guide.steps.map(step => {
        const index = oldSteps.indexOf(step.description);
        return index < 0 ? step : { ...step, description: defaults.steps[index + 1].description };
      }),
      platformTitle: guide.platformTitle === "Працює на планшеті й комп’ютері" ? defaults.platformTitle : guide.platformTitle,
      platformDescription: guide.platformDescription === "PDF можна відкрити у застосунку для нотаток або переглянути у звичайному PDF-рідері." ? defaults.platformDescription : guide.platformDescription,
      apps: JSON.stringify(guide.apps) === JSON.stringify(notebookApps) ? defaults.apps : guide.apps,
      platformNote: guide.platformNote ?? defaults.platformNote,
      print: guide.print ?? defaults.print,
    },
  };
}

export async function readNotebookPage(bucket: NonNullable<NotebookEnv["NOTEBOOKS_BUCKET"]>) {
  const object = await bucket.get("page.json");
  return object
    ? { page: normalizePage(await object.json() as NotebookPageContent), revision: object.etag }
    : { page: defaultNotebookPage, revision: "initial" };
}

export function validNotebookPage(value: unknown): value is NotebookPageContent {
  if (!value || typeof value !== "object") return false;
  const p = value as NotebookPageContent;
  const text = (v: unknown) => typeof v === "string" && v.trim().length > 0 && v.length <= 3000;
  const fields = (v: unknown, keys: string[]) => Boolean(v && typeof v === "object" && keys.every(k => text((v as Record<string, unknown>)[k])));
  const list = (v: unknown) => Array.isArray(v) && v.length > 0 && v.length <= 30 && v.every(text);
  return fields(p.hero, ["label", "title", "description", "button", "note"])
    && fields(p.guide, ["label", "title", "description", "platformTitle", "platformDescription"])
    && Array.isArray(p.guide.steps) && p.guide.steps.length > 0 && p.guide.steps.length <= 12
    && p.guide.steps.every(s => fields(s, ["title", "description"])) && list(p.guide.apps)
    && text(p.guide.platformNote) && fields(p.guide.print, ["title", "description", "note"])
    && fields(p.catalog, ["label", "title", "description", "empty"])
    && fields(p.feedback, ["label", "title", "description", "privacy"])
    && fields(p.faq, ["label", "title"]) && Array.isArray(p.faq.items) && p.faq.items.length <= 50
    && p.faq.items.every(s => fields(s, ["question", "answer"]))
    && Boolean(p.instructions && list(p.instructions.ipad) && list(p.instructions.android));
}

export async function writeNotebookPage(bucket: NonNullable<NotebookEnv["NOTEBOOKS_BUCKET"]>, page: NotebookPageContent, revision: string) {
  const onlyIf = new Headers(revision === "initial" ? { "If-None-Match": "*" } : { "If-Match": `"${revision}"` });
  return bucket.put("page.json", JSON.stringify(page), { onlyIf, httpMetadata: { contentType: "application/json" } });
}
