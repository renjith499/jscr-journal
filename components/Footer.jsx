import Link from "next/link";

const groups = [
  ["Journal", [["Articles", "/#articles"], ["Subjects", "/#categories"], ["About the journal", "/#about"], ["Submit manuscript", "/submit-paper"]]],
  ["Research resources", [["Connected research", "/research-lineage"], ["Research tools", "/tools"], ["Graph digitizer", "/tools/graph-digitizer"], ["Material models", "/tools/material-models"], ["Markdown editor", "/md"]]],
  ["Learning & outreach", [["Learning activities", "/learn"], ["Mahi’s Vault", "/learn/mahis-vault"]]],
  ["Editorial office", [["research@desyngo.com", "mailto:research@desyngo.com"]]],
];

export function Footer() {
  return (
    <footer className="journal-footer">
      <div className="journal-container">
        <div className="journal-footer-intro">
          <span className="journal-footer-wordmark">JSCR</span>
          <p>Journal of Scientific Computing &amp; Research</p>
        </div>
        <div className="journal-footer-grid">
          {groups.map(([title, links]) => <div key={title}><h3>{title}</h3><ul>{links.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul></div>)}
        </div>
        <p className="journal-copyright">© 2026 Journal of Scientific Computing &amp; Research. All rights reserved.</p>
      </div>
    </footer>
  );
}
