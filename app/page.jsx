import Link from "next/link";
import { HeroSection } from "@/components/HeroSection";
import { SearchFilters } from "@/components/SearchFilters";
import { getArticles } from "@/lib/github/articles";

export const revalidate = 300;

export default async function HomePage() {
  const result = await getArticles();
  const articles = result.articles.map(({slug, title, authors, date, category, abstract, keywords, thumbnail, pdfUrl, doi, journal, openAccess, peerReviewed}) => ({
    slug, title, authors, date, category, abstract, keywords, thumbnail, pdfUrl, doi, journal, openAccess, peerReviewed,
  }));

  return (
    <main id="home" className="journal-main journal-container">
      <h1 className="sr-only">Journal of Scientific Computing &amp; Research</h1>
      <div className="journal-home-grid">
        <div className="min-w-0" id="journals">
          <SearchFilters articles={articles} catalogueAvailable={result.ok} />
        </div>
        <aside className="journal-home-aside" aria-label="Journal resources">
          <section className="journal-sidebar-section">
            <h2><Link href="/tools">Research tools</Link></h2>
            <ul className="journal-resource-list">
              <li>
                <Link className="journal-resource-link" href="/tools/graph-digitizer">Graph digitizer</Link>
                <p>Calibrate axes and extract data from published figures.</p>
              </li>
              <li>
                <Link className="journal-resource-link" href="/tools/material-models">Material models</Link>
                <p>Build and save an Abaqus material library.</p>
                <ul className="journal-calculators">
                  <li><Link href="/tools/cdp-calculator">Concrete damaged plasticity</Link></li>
                  <li><Link href="/tools/steel-calculator">Steel calculator</Link></li>
                  <li><Link href="/tools/composite-property-calculator">Composite properties</Link></li>
                </ul>
              </li>
            </ul>
          </section>
          <section className="journal-sidebar-section">
            <h2><Link href="/learn">Learning &amp; outreach</Link></h2>
            <Link href="/learn/mahis-vault" className="journal-resource-link">Mahi’s Vault</Link>
            <p>Practise arithmetic through ten stages of a mathematics adventure.</p>
          </section>
          <section className="journal-sidebar-section">
            <h2>For authors</h2>
            <Link href="/md" className="journal-resource-link">Markdown editor</Link>
            <Link href="/submit-paper" className="journal-resource-link">Submit a manuscript</Link>
          </section>
        </aside>
      </div>
      <HeroSection />
    </main>
  );
}
