import Link from "next/link";
import { getArticles } from "@/lib/github/articles";
import { ResearchLineageMap } from "@/components/ResearchLineageMap";
import { ResearchRequestForm } from "@/components/ResearchRequestForm";
import styles from "@/components/ResearchProgramme.module.css";

export const revalidate = 300;
export const metadata = {
  title: "Connected research and reproducibility",
  description: "Trace originating and follow-up research, request simulation materials, propose replication studies, and learn how JSCR plans to share research-package revenue with eligible authors and compensate independent reviewers.",
  alternates: { canonical: "/research-lineage" },
};

function ProgrammePolicy() {
  return (
    <section id="research-programme-policy" className={styles.policy} aria-labelledby="programme-policy-heading">
      <h2 id="programme-policy-heading" className={styles.sectionHeading}>Responsible research and fair compensation</h2>
      <p className={styles.intro}>JSCR aims to reward original, accountable research and rigorous independent review. All decisions are manual in this initial programme; payments and honoraria are not automatic.</p>
      <div className={styles.policyGrid}>
        <div>
          <h3>Authors and research revenue</h3>
          <ul>
            <li>Optional reproducibility-package fees may be shared between eligible authors and JSCR. The percentage is determined for each article, not set by a universal rate.</li>
            <li>Before any payment, JSCR will document the total fee, applicable charges, amount or percentage allocated to authors and the journal, access terms and delivery details. Co-authors must agree their allocation before a package is approved.</li>
            <li>Verification and package approval require confirmed author identity and contribution, supporting methods and original research evidence, permission to share materials, and disclosure of relevant AI use.</li>
            <li>AI-assisted work is welcome when authors make a genuine intellectual contribution, verify the work and take responsibility for it. Merely generated or misrepresented research is not eligible. Decisions must rely on evidence and independent review, not on an AI-detection score or writing style.</li>
          </ul>
          <p className={styles.small}><a className="journal-text-link" href="mailto:research@desyngo.com?subject=JSCR%20author%20package%20eligibility">Discuss author package eligibility →</a></p>
        </div>
        <div>
          <h3>Independent reviewer honoraria</h3>
          <ul>
            <li>Eligible reviewers may receive an honorarium for a completed, substantive independent review, when funding is available and the amount has been agreed in advance.</li>
            <li>Reviewer identity, relevant expertise and conflicts of interest must be checked. Reviews must be specific, reasoned and helpful in assessing methods, evidence and conclusions.</li>
            <li>Honoraria must not depend on whether an article is accepted, rejected or revised. Paying for a package does not buy acceptance, peer review or favourable findings.</li>
            <li>Reviewers should disclose AI assistance under the journal’s applicable review policy and preserve manuscript confidentiality.</li>
          </ul>
          <p className={styles.small}><a className="journal-text-link" href="mailto:research@desyngo.com?subject=JSCR%20independent%20reviewer%20interest">Express interest in independent reviewing →</a></p>
          <p className={styles.small}>Include your relevant expertise and professional profile. Do not email identity documents or confidential manuscripts.</p>
        </div>
        <div>
          <h3>Reproduction and access</h3>
          <ul>
            <li>The published paper and essential methodological information remain accessible for evaluation. Optional packages are intended to make the reuse of permitted engineering files easier.</li>
            <li>Research data, code, model files and software settings will be clearly identified where available. Access terms, legitimate restrictions and version information should be disclosed.</li>
            <li>Editors and independent peer reviewers must be able to request underlying evidence for evaluation without being required to buy a convenience package.</li>
          </ul>
        </div>
        <div>
          <h3>Advance, do not duplicate</h3>
          <ul>
            <li>Researchers may reproduce a baseline and extend it in accordance with the agreed license or permission. Cite the original work and clearly identify what has been reused and what is new.</li>
            <li>Independent replication, negative results and documented corrections are valuable research. A new article should clearly identify its contribution or its independent validation purpose.</li>
            <li>Do not present another researcher’s copied text, data or files as original work. Obtain permission where required and disclose material conflicts of interest.</li>
            <li>JSCR will examine credible integrity concerns before approving files, compensation or research connections.</li>
          </ul>
        </div>
      </div>
      <p className={styles.small}>Programme status: manual requests and editorial eligibility review. No online checkout, automated payouts, confirmed funding, or reviewer honorarium amount is established through this page.</p>
    </section>
  );
}

export default async function ResearchLineagePage({ searchParams }) {
  const query = await searchParams;
  const result = await getArticles();
  const articles = result.ok ? result.articles : [];
  const article = articles.find(item => item.slug === query?.article) || articles[0];
  const defaultIdea = typeof query?.idea === "string" && /^\d+$/.test(query.idea) ? Number(query.idea) : undefined;
  return (
    <main className={`journal-container journal-main ${styles.page}`}>
      <div className="journal-breadcrumb"><Link href="/">JSCR</Link> / Connected research</div>
      <div className={styles.pageHeader}>
        <h1>Connected research</h1>
        <p>Find the origin of a study, reproduce its results, and identify the next research question. Follow work across journals and request the materials you need to make an independent contribution.</p>
        <div className={styles.jumpLinks}><a className="journal-text-link" href="#research-materials">Request materials</a><a className="journal-text-link" href="#research-programme-policy">Research integrity & compensation</a></div>
      </div>
      {article ? (
        <>
          <form className={styles.selector} action="/research-lineage" method="get">
            <label htmlFor="research-article">Explore a published study</label>
            <div><select id="research-article" name="article" defaultValue={article.slug}>{articles.map(item => <option key={item.slug} value={item.slug}>{item.title}</option>)}</select><button className="journal-primary-action" type="submit">View lineage</button></div>
          </form>
          <ResearchLineageMap article={article} articles={articles} />
          <ResearchRequestForm key={`${article.slug}-${query?.purpose || ""}-${defaultIdea ?? ""}`} article={article} defaultPurpose={query?.purpose} defaultIdea={defaultIdea} />
        </>
      ) : <p className="journal-notice">{result.ok ? "No articles are listed yet." : "The article catalogue is temporarily unavailable."} Please contact <a href="mailto:research@desyngo.com">research@desyngo.com</a> for research materials.</p>}
      <ProgrammePolicy />
    </main>
  );
}
