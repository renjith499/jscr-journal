import { Download } from "lucide-react";
import Link from "next/link";
import { ScientificThumbnail } from "./ScientificThumbnail";

export function ArticleCard({ article }) {
  const href = `/articles/${article.slug}`;
  return (
    <article className="journal-article-row">
      <p className="journal-article-meta">{article.category}{article.date && <> <span aria-hidden="true">·</span> {String(article.date).slice(0, 10)}</>}</p>
      <h3><Link href={href}>{article.title}</Link></h3>
      <p className="journal-authors">{article.authors?.join(", ")}</p>
      <div className={article.thumbnail ? "journal-lead" : undefined}>
        {article.thumbnail && (
          <Link href={href} className="journal-feature-image" aria-label={`Read ${article.title}`}>
            <ScientificThumbnail key={article.thumbnail} src={article.thumbnail} alt={article.title} compact />
          </Link>
        )}
        <div className="min-w-0">
          <p className={`journal-list-abstract${article.thumbnail ? " !mt-0" : ""}`}>{article.abstract}</p>
          <div className="journal-article-actions">
            <Link href={href} className="journal-text-link">Read article</Link>
            {article.pdfUrl && <a href={article.pdfUrl} className="journal-text-link"><Download size={15} /> PDF</a>}
            <Link href={href + "#citation"} className="journal-text-link">Cite</Link>
          </div>
        </div>
      </div>
    </article>
  );
}
