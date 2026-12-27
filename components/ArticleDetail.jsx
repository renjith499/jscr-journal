import { Download } from "lucide-react";
import Link from "next/link";
import { CitationBox } from "./CitationBox";
import { MarkdownRenderer } from "./MarkdownRenderer";
import { ScientificThumbnail } from "./ScientificThumbnail";
import { ShareArticle } from "./ShareArticle";
import { TableOfContents } from "./TableOfContents";
import { ResearchLineageMap } from "./ResearchLineageMap";

function formatDate(value) {
  if (!value) return "Not specified";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? String(value) : new Intl.DateTimeFormat("en", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }).format(date);
}

export function ArticleDetail({ article, sourceStatus, researchArticles = [] }) {
  const canonicalUrl = `https://www.jscr.in/articles/${article.slug}`;
  const isSample = sourceStatus === "sample";
  const content = (article.content || "").replace(/^\s*# +([^\n]+)\n/, (line, heading) =>
    heading.trim() === article.title.trim() ? "" : line);
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ScholarlyArticle",
    headline: article.title,
    description: article.abstract,
    url: canonicalUrl,
    mainEntityOfPage: canonicalUrl,
    datePublished: article.date,
    dateModified: article.lastUpdated || article.date,
    author: article.authors?.map(name => ({ "@type": "Person", name })),
    keywords: article.keywords?.join(", "),
    publisher: { "@id": "https://www.jscr.in/#organization" },
    isPartOf: { "@type": "Periodical", name: "Journal of Scientific Computing & Research", issn: article.issn || undefined },
    identifier: article.doi ? { "@type": "PropertyValue", propertyID: "DOI", value: article.doi } : undefined,
    inLanguage: "en",
  };

  return (
    <main className="journal-container journal-paper journal-main">
      {!isSample && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />}
      <div className="journal-breadcrumb"><Link href="/">JSCR</Link> / <Link href="/#articles">Articles</Link> / {article.category}</div>
      {isSample && <p className="journal-notice">Demonstration article — not a verified published paper.</p>}
      <div className="journal-paper-grid">
        <article className="min-w-0">
          <div className="journal-paper-header">
            <p className="journal-article-meta">{article.category}{article.date && <> · {formatDate(article.date)}</>}</p>
            <h1>{article.title}</h1>
            <p className="journal-paper-authors">{article.authors?.join(", ")}</p>
            <dl className="journal-paper-meta">
              <div><dt>DOI</dt><dd>{article.doi && !isSample ? <a href={`https://doi.org/${article.doi}`} target="_blank" rel="noreferrer" className="journal-text-link break-all">{article.doi}</a> : "Not assigned"}</dd></div>
              <div><dt>Published</dt><dd>{isSample ? "Demonstration" : formatDate(article.date)}</dd></div>
              <div><dt>Last updated</dt><dd>{formatDate(article.lastUpdated)}</dd></div>
            </dl>
            <div className="journal-article-actions">
              {article.pdfUrl && <a href={article.pdfUrl} className="journal-primary-action"><Download size={17} /> Download PDF</a>}
              <a href="#citation" className="journal-action-button">Cite</a>
              <ShareArticle title={article.title} url={canonicalUrl} />
              {!isSample && <Link className="journal-action-button" href={`/research-lineage?article=${encodeURIComponent(article.slug)}#research-materials`}>Request research materials</Link>}
            </div>
          </div>
          <section className="journal-paper-abstract">
            <h2>Abstract</h2><p>{article.abstract}</p>
            {!!article.keywords?.length && <p className="journal-keywords"><strong>Keywords:</strong> {article.keywords.join("; ")}</p>}
          </section>
          {article.thumbnail && <figure className="journal-paper-figure"><ScientificThumbnail src={article.thumbnail} alt={article.title} /></figure>}
          <div className="journal-paper-body"><MarkdownRenderer content={content} /></div>
          {!isSample && <section id="research-lineage" className="mt-10" style={{ scrollMarginTop: 180 }}>
            <ResearchLineageMap article={article} articles={researchArticles} compact />
            <Link className="journal-text-link mt-3" href={`/research-lineage?article=${encodeURIComponent(article.slug)}`}>Explore the research lineage and propose follow-up work →</Link>
          </section>}
          <CitationBox article={isSample ? { ...article, doi: "" } : article} />
        </article>
        <aside className="journal-paper-aside">
          <TableOfContents headings={article.headings} />
          {!isSample && <section className="journal-sidebar-section"><h2>Connected research</h2><p>Trace where this study originated, explore follow-up ideas, or request supporting files.</p><div className="mt-3 flex flex-col items-start gap-3"><a href="#research-lineage" className="journal-text-link">Research lineage</a><Link href={`/research-lineage?article=${encodeURIComponent(article.slug)}#research-materials`} className="journal-text-link">Request research materials</Link></div></section>}
          <section className="journal-sidebar-section">
            <h2>Article metrics</h2>
            <dl className="journal-metric-list">
              {[["Views", "Not recorded"], ["Downloads", "Not recorded"], ["Citations", "Not recorded"], ["Publication year", article.date ? String(article.date).slice(0, 4) : "Not recorded"]].map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}
            </dl>
          </section>
          <section className="journal-sidebar-section">
            <h2>Authors</h2>
            <ul className="journal-author-list">{article.authors?.map(author => <li key={author}>{author}</li>)}</ul>
          </section>
          {!isSample && article.githubUrl && article.githubUrl !== "#" && <section className="journal-sidebar-section"><h2>Article source</h2><a className="journal-text-link" href={article.githubUrl} target="_blank" rel="noreferrer">View Markdown on GitHub</a></section>}
        </aside>
      </div>
    </main>
  );
}
