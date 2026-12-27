import Link from "next/link";
import { ArrowRight, ArrowDown, ExternalLink } from "lucide-react";
import { getResearchConnections, relationLabel } from "@/lib/research-lineage";
import styles from "./ResearchProgramme.module.css";

function StudyNode({ node, current = false }) {
  return (
    <div className={`${styles.node} ${current ? styles.current : ""}`}>
      <p className={styles.nodeMeta}>{current ? "JSCR article" : node.recorded === false ? "Source not found in catalogue" : node.external ? "External published source" : "JSCR published article"}{node.year && ` · ${node.year}`}</p>
      <h4>{node.href ? (node.external
        ? <a href={node.href} target="_blank" rel="noreferrer">{node.title} <ExternalLink size={13} aria-label="External link" /></a>
        : <Link href={node.href}>{node.title}</Link>) : node.title}</h4>
      {node.note && <p className={styles.nodeNote}>{node.note}</p>}
      {!current && node.mapHref && <Link className="journal-text-link" href={node.mapHref}>View its lineage</Link>}
    </div>
  );
}

export function ResearchLineageMap({ article, articles = [], compact = false }) {
  const data = getResearchConnections(article, articles);
  return (
    <section className={styles.map} aria-label="Research lineage diagram">
      <h2 className={styles.sectionHeading}>Research lineage</h2>
      <p className={styles.intro}>Follow documented research relationships from the originating study through published extensions and independent follow-up.</p>
      <div className={`${styles.flow} ${compact ? styles.compact : ""}`}>
        <div className={styles.column}>
          <h3>Originating research</h3>
          {data.parents.length ? data.parents.map((parent, i) => (
            <div className={styles.cardGroup} key={`${parent.slug || parent.url}-${i}`}>
              <StudyNode node={parent} />
              <p className={styles.relation}>{relationLabel(parent.relation)} this source</p>
            </div>
          )) : <p className={styles.empty}>No originating research relationship recorded yet.</p>}
        </div>
        <div className={styles.connector} aria-hidden="true"><ArrowRight className={styles.arrowRight} size={21}/><ArrowDown className={styles.arrowDown} size={21}/></div>
        <div className={styles.column}>
          <h3>Selected study</h3>
          <StudyNode current node={{ title: article.title, href: `/articles/${article.slug}`, year: String(article.date || "").slice(0,4), note: data.contribution }}/>
        </div>
        <div className={styles.connector} aria-hidden="true"><ArrowRight className={styles.arrowRight} size={21}/><ArrowDown className={styles.arrowDown} size={21}/></div>
        <div className={styles.column}>
          <h3>Published follow-up</h3>
          {data.followups.length ? data.followups.map((followup, i) => (
            <div className={styles.cardGroup} key={`${followup.href}-${i}`}>
              <p className={styles.relation}>{relationLabel(followup.relation)} the selected study</p>
              <StudyNode node={followup}/>
            </div>
          )) : <p className={styles.empty}>No follow-up papers linked yet. New research can extend or independently test this study.</p>}
        </div>
      </div>
      {data.ideas.length > 0 && (
        <div className={styles.ideas}>
          <h3>Open research opportunities</h3>
          <p className={styles.intro}>Suggested future investigations · Not completed or published work.</p>
          <div className={styles.ideaGrid}>{data.ideas.map((idea,i) => (
            <div className={styles.idea} key={i}><h4>{idea.title}</h4><p>{idea.note}</p><Link className="journal-text-link" href={`/research-lineage?article=${encodeURIComponent(article.slug)}&purpose=extend&idea=${i}#research-materials`}>Propose an extension →</Link></div>
          ))}</div>
        </div>
      )}
      <p className={styles.small}>A connection records the stated relationship between works; it is not a claim that results have been independently validated.</p>
    </section>
  );
}
