import { json, readCatalog, type NotebookContext } from "../../../src/server/notebooks";
import { notebooks } from "../../../src/data/notebooks";

export async function onRequestGet({ env }: NotebookContext) {
  if (!env.NOTEBOOKS_BUCKET) return json({ products: notebooks.filter((p) => p.active) });
  const { products } = await readCatalog(env.NOTEBOOKS_BUCKET);
  return json({ products: products.filter((p) => p.active) });
}
