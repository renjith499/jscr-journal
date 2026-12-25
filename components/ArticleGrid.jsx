import { ArticleCard } from "./ArticleCard";

export function ArticleGrid({ articles }) {
  return <div className="journal-article-list">{articles.map(article => <ArticleCard key={article.slug} article={article} />)}</div>;
}
