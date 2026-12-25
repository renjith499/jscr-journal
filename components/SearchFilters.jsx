"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { FeaturedArticle } from "./FeaturedArticle";
import { ArticleGrid } from "./ArticleGrid";

const defaultCategories = ["FEA", "CFD", "Composites", "Robotics", "Renewable Energy", "AI in Engineering"];
const empty = { year: "", author: "", journal: "", access: "", review: "" };
const normalize = value => String(value ?? "").trim().toLowerCase();
const uniq = values => [...new Set(values.filter(Boolean))].sort();

export function SearchFilters({ articles = [], catalogueAvailable = true }) {
  const [query, setQuery] = useState("");
  const [subject, setSubject] = useState("");
  const [advanced, setAdvanced] = useState(false);
  const [filters, setFilters] = useState(empty);
  const categories = uniq([...defaultCategories, ...articles.map(article => article.category)]);
  const year = article => String(article.date || "").slice(0, 4);
  const options = {
    year: uniq(articles.map(year)).reverse(),
    author: uniq(articles.flatMap(article => article.authors || [])),
    journal: uniq(articles.map(article => article.journal || "JSCR")),
    access: ["Open access", "Restricted", "Not recorded"],
    review: ["Peer reviewed", "Not peer reviewed", "Not recorded"],
  };
  const accessStatus = article => article.openAccess === true ? "Open access" : article.openAccess === false ? "Restricted" : "Not recorded";
  const reviewStatus = article => article.peerReviewed === true ? "Peer reviewed" : article.peerReviewed === false ? "Not peer reviewed" : "Not recorded";
  const visible = useMemo(() => articles.filter(article => {
    const haystack = [article.title, article.abstract, article.doi, article.category, article.journal || "JSCR", ...(article.authors || []), ...(article.keywords || [])].map(normalize).join(" ");
    return normalize(query).split(/\s+/).filter(Boolean).every(word => haystack.includes(word))
      && (!subject || normalize(article.category) === normalize(subject) || (article.keywords || []).some(word => normalize(word) === normalize(subject)))
      && (!filters.year || year(article) === filters.year)
      && (!filters.author || article.authors?.includes(filters.author))
      && (!filters.journal || (article.journal || "JSCR") === filters.journal)
      && (!filters.access || accessStatus(article) === filters.access)
      && (!filters.review || reviewStatus(article) === filters.review);
  }), [articles, filters, query, subject]);

  const searching = Boolean(query.trim() || subject || Object.values(filters).some(Boolean));
  return (
    <section id="articles" className="journal-section">
      <div className="journal-section-heading"><h2>{searching ? "Search results" : "Latest research"}</h2></div>
      <div className="journal-search-row">
        <label className="journal-search">
          <Search size={19} aria-hidden="true" />
          <span className="sr-only">Search articles</span>
          <input id="article-query" type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search title, author, DOI or keywords" />
        </label>
        <button type="button" aria-expanded={advanced} aria-controls="journal-advanced-filters" className="journal-filter-button" onClick={() => setAdvanced(!advanced)}><SlidersHorizontal size={17} /> Filters</button>
      </div>
      <div id="categories" className="journal-subjects" aria-label="Filter by subject">
        {["", ...categories].map(category => <button key={category || "all"} type="button" aria-pressed={subject === category} className={subject === category ? "journal-subject-active" : ""} onClick={() => setSubject(category)}>{category || "All subjects"}</button>)}
      </div>
      {advanced && (
        <div id="journal-advanced-filters" className="journal-advanced-filters">
          {[["year", "Year"], ["author", "Author"], ["journal", "Journal"], ["access", "Open access"], ["review", "Peer review"]].map(([key, label]) => (
            <label key={key}>{label}<select value={filters[key]} onChange={event => setFilters(current => ({ ...current, [key]: event.target.value }))}><option value="">Any</option>{options[key].map(option => <option key={option} value={option}>{option}</option>)}</select></label>
          ))}
        </div>
      )}
      <div className="journal-results">
        <p role="status">{catalogueAvailable ? `${visible.length} ${visible.length === 1 ? "article" : "articles"}` : "Catalogue unavailable"}</p>
        {(query || subject || Object.values(filters).some(Boolean)) && <button type="button" className="journal-text-link" onClick={() => { setQuery(""); setSubject(""); setFilters(empty); }}>Clear filters</button>}
      </div>
      {!catalogueAvailable ? <p className="journal-notice">The article catalogue is temporarily unavailable. You can still use the research tools and learning resources.</p> :
        !visible.length ? <p className="journal-notice">{searching ? "No articles match the current search." : "No articles are currently listed."}</p> :
        searching ? <ArticleGrid articles={visible} /> :
        <><FeaturedArticle article={visible[0]} /><ArticleGrid articles={visible.slice(1)} /></>}
    </section>
  );
}
