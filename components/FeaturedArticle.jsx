import { Download } from "lucide-react";
import Link from "next/link";
import { ScientificThumbnail } from "./ScientificThumbnail";

export function FeaturedArticle({ article }) {
  if (!article) return null;
  const href = `/articles/${article.slug}`;
  const published = new Date(article.date);
  const date = article.date && !Number.isNaN(published.getTime()) ?
    published.toLocaleDateString("en-GB", { day:"numeric", month:"long", year:"numeric", timeZone:"UTC" }) : "";
  return (
    <article className="journal-feature">
      <p className="journal-article-meta">{article.category}{date && <> <span aria-hidden="true"> · </span> {date}</>}</p>
      <h3><Link href={href}>{article.title}</Link></h3>
      <p className="journal-authors">{article.authors?.join(", ")}</p>
      <div className="journal-lead">
        {article.thumbnail && <Link href={href} className="journal-feature-image" aria-label={`Read ${article.title}`}><ScientificThumbnail key={article.thumbnail} src={article.thumbnail} alt={article.title} compact /></Link>}
        <div className="min-w-0">
          <p className="journal-feature-abstract">{article.abstract}</p>
          <div className="journal-article-actions">
            <Link href={href} className="journal-primary-action">Read article</Link>
            {article.pdfUrl && <a href={article.pdfUrl} className="journal-text-link"><Download size={16} /> PDF</a>}
            <Link href={href+"#citation"} className="journal-text-link">Cite</Link>
          </div>
        </div>
      </div>
    </article>
  );
}
