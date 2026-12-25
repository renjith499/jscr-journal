import { Download } from "lucide-react";
import Link from "next/link";

export function ArticleCard({ article }) {
  return (
    <article className="journal-article-row">
      <p className="journal-article-meta">{article.category}{article.date && <> <span aria-hidden="true">·</span> {String(article.date).slice(0, 10)}</>}</p>
      <h3><Link href={`/articles/${article.slug}`}>{article.title}</Link></h3>
      <p className="journal-authors">{article.authors?.join(", ")}</p>
      <p className="journal-list-abstract">{article.abstract}</p>
      <div className="journal-article-actions">
        <Link href={`/articles/${article.slug}`} className="journal-text-link">Read article</Link>
        {article.pdfUrl && <a href={article.pdfUrl} className="journal-text-link"><Download size={15} /> PDF</a>}
        <Link href={`/articles/${article.slug}#citation`} className="journal-text-link">Cite</Link>
      </div>
    </article>
  );
}
