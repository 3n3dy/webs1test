import { defaultNotebookPage } from "../../../src/data/notebookPage";
import { json, type NotebookContext } from "../../../src/server/notebooks";
import { readNotebookPage } from "../../../src/server/notebookPage";

export async function onRequestGet({ env }: NotebookContext) {
  return json({ page: env.NOTEBOOKS_BUCKET ? (await readNotebookPage(env.NOTEBOOKS_BUCKET)).page : defaultNotebookPage });
}
