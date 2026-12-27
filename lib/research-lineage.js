// Article-specific research relationships live in each Markdown front matter.
// A relationship is recorded only when the source study and its role are known.
const relations = {
  extends: "Extends",
  reproduces: "Reproduces",
  validates: "Independently validates",
  corrects: "Corrects",
  compares: "Compares with",
  builds_on: "Builds on",
};
const string = value => typeof value === "string" ? value.trim() : "";
const list = value => Array.isArray(value) ? value : [];
const slug = value => /^[a-z0-9][a-z0-9-]*$/.test(string(value)) ? string(value) : "";
function https(value) {
  try { const url = new URL(string(value)); return url.protocol === "https:" ? url.href : ""; }
  catch { return ""; }
}

export function normalizeResearch(value) {
  const r = value && typeof value === "object" ? value : {};
  const parents = list(r.parents).map(parent => {
    if (!parent || typeof parent !== "object") return null;
    const articleSlug = slug(parent.slug);
    const url = https(parent.url);
    const title = string(parent.title);
    if (!articleSlug && (!url || !title)) return null;
    const relation = Object.hasOwn(relations, parent.relation) ? parent.relation : "builds_on";
    return { slug: articleSlug, url, title, year: string(String(parent.year ?? "")), relation, note: string(parent.note) };
  }).filter(Boolean);
  return {
    parents,
    contribution: string(r.contribution),
    ideas: list(r.ideas).map(idea => ({ title: string(idea?.title), note: string(idea?.note) })).filter(idea => idea.title),
    requestItems: list(r.requestItems).map(string).filter(Boolean),
    materialsNote: string(r.materialsNote),
  };
}
export const relationLabel = value => relations[value] || "Builds on";

export function getResearchConnections(article, articles) {
  const research = normalizeResearch(article?.research);
  const catalogue = new Map(list(articles).map(a => [a.slug, a]));
  const parents = research.parents.filter(p => p.slug !== article.slug).map(parent => {
    const source = catalogue.get(parent.slug);
    return {
      ...parent,
      title: source?.title || parent.title || parent.slug,
      year: source?.date ? String(source.date).slice(0, 4) : parent.year,
      href: source ? `/articles/${source.slug}` : parent.url,
      mapHref: source ? `/research-lineage?article=${encodeURIComponent(source.slug)}` : "",
      external: !source,
      recorded: Boolean(source || parent.url),
    };
  });
  const followups = list(articles).flatMap(candidate => {
    if (candidate.slug === article.slug) return [];
    const matched = normalizeResearch(candidate.research).parents.find(p => p.slug === article.slug);
    return matched ? [{
      title: candidate.title, year: String(candidate.date || "").slice(0, 4),
      href: `/articles/${candidate.slug}`, mapHref: `/research-lineage?article=${encodeURIComponent(candidate.slug)}`,
      relation: matched.relation, note: matched.note, external: false, recorded: true,
    }] : [];
  });
  return { ...research, parents, followups };
}

export const defaultRequestItems = [
  "Geometry and dimensions", "Boundary and initial conditions",
  "Material properties and assumptions", "Input files, mesh and solver settings",
  "Research code or calculation scripts", "Result data and validation files",
];
