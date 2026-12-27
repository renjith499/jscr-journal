"use client";

import { useState } from "react";
import { Mail, Copy } from "lucide-react";
import { defaultRequestItems } from "@/lib/research-lineage";
import styles from "./ResearchProgramme.module.css";

const contact = "research@desyngo.com";
const purposes = {
  reproduce: "Reproduce or independently validate the study",
  extend: "Extend the research with a new contribution",
  discrepancy: "Report a discrepancy or request clarification",
};
export function ResearchRequestForm({ article, defaultPurpose, defaultIdea }) {
  const topics = article.research?.requestItems?.length ? article.research.requestItems : defaultRequestItems;
  const [purpose, setPurpose] = useState(typeof defaultPurpose === "string" && Object.hasOwn(purposes, defaultPurpose) ? defaultPurpose : "reproduce");
  const [selected, setSelected] = useState([]);
  const [notice, setNotice] = useState("");
  const initialIdea = Number.isInteger(defaultIdea) && article.research?.ideas?.[defaultIdea]?.title
    ? `Proposed extension: ${article.research.ideas[defaultIdea].title}\n` : "";
  function makeEmail(form) {
    const data = new FormData(form);
    const lines = [
      "Dear JSCR editorial team,", "",
      `Article: ${article.title}`,
      `Article link: https://www.jscr.in/articles/${article.slug}`,
      `Purpose: ${purposes[purpose]}`,
      `Researcher: ${String(data.get("name") || "").trim()}`,
      `Email: ${String(data.get("email") || "").trim()}`,
      `Affiliation: ${String(data.get("affiliation") || "Not specified").trim()}`,
      "", "Requested materials:", ...(selected.length ? selected.map(x => `- ${x}`) : ["- Please advise which relevant materials can be shared."]),
      "", "Research objective:", String(data.get("objective") || "").trim(),
      "", "Please confirm available files, versions, access terms, any optional package fee, and the author revenue share before payment.",
      "I intend to cite the originating research and respect the agreed reuse terms.",
    ];
    const subject = `JSCR research materials request: ${article.title}`;
    return { subject, body: lines.join("\n") };
  }
  function submit(event) {
    event.preventDefault();
    const data = makeEmail(event.currentTarget);
    window.location.href = `mailto:${contact}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(data.body)}`;
    setNotice("An email draft has been requested. Review and send it from your email app; no request or payment has been submitted automatically.");
  }
  async function copy(event) {
    const form = event.currentTarget.form;
    if (!form.reportValidity()) return;
    const data = makeEmail(form);
    try {
      await navigator.clipboard.writeText(`To: ${contact}\nSubject: ${data.subject}\n\n${data.body}`);
      setNotice("Request copied. Paste it into your email app and send it to research@desyngo.com.");
    } catch {
      setNotice("Clipboard access is unavailable. Please use Open email draft or email research@desyngo.com directly.");
    }
  }
  return (
    <section id="research-materials" className={styles.request} aria-labelledby="materials-heading">
      <div>
        <h2 id="materials-heading" className={styles.sectionHeading}>Request a reproducibility package</h2>
        <p className={styles.intro}>{article.research?.materialsNote || "Availability of reusable files, permissions and versions must be confirmed by the authors."}</p>
        <div className={styles.info}><strong>Read the research free.</strong> The optional package may carry a nominal, disclosed preparation and access fee. JSCR will confirm actual file availability, the price, reuse terms and the author revenue share before payment. No automatic payment or guaranteed file delivery is implied by this form.</div>
        <h3 className={styles.subheading}>Request workflow</h3>
        <ol className={styles.steps}><li>Describe what you want to reproduce, verify or improve.</li><li>JSCR and the authors confirm available materials and access terms.</li><li>Receive a written quote, fee breakdown and delivery details. Pay only if you agree.</li><li>Validate the baseline, make your own contribution and cite it in follow-up research.</li></ol>
      </div>
      <form className={styles.form} onSubmit={submit}>
        <p className={styles.nodeMeta}>Request for</p><p className={styles.formTitle}>{article.title}</p>
        <label>Your name<input name="name" required maxLength={100} autoComplete="name" /></label>
        <label>Email<input type="email" name="email" required maxLength={160} autoComplete="email" /></label>
        <label>Institution or organisation (optional)<input name="affiliation" maxLength={160} /></label>
        <label>Research purpose<select value={purpose} onChange={e => setPurpose(e.target.value)}>{Object.entries(purposes).map(([value,label]) => <option key={value} value={value}>{label}</option>)}</select></label>
        <fieldset><legend>Materials you would like to request</legend><p className={styles.small}>Requestable categories, not an inventory of deposited files.</p>{topics.map(topic => <label className={styles.check} key={topic}><input type="checkbox" checked={selected.includes(topic)} onChange={e => setSelected(prev => e.target.checked ? [...prev, topic] : prev.filter(x => x !== topic))}/><span>{topic}</span></label>)}</fieldset>
        <label>Research objective<textarea name="objective" rows={4} required maxLength={1500} defaultValue={initialIdea} placeholder="Which result would you reproduce or what new question would you investigate?" /></label>
        <label className={styles.check}><input type="checkbox" required name="attribution"/><span>I will identify reused materials, cite the originating work and comply with the agreed access and reuse terms.</span></label>
        <div className={styles.actions}><button className="journal-primary-action" type="submit"><Mail size={17}/> Open email draft</button><button className="journal-action-button" type="button" onClick={copy}><Copy size={16}/> Copy request</button></div>
        <p className={styles.small}>This form opens your email app or copies the draft. JSCR does not receive anything until you send the email. Do not include confidential data. Contact <a className="journal-text-link" href={`mailto:${contact}`}>{contact}</a> directly if needed.</p>
        {notice && <p className={styles.notice} role="status">{notice}</p>}
      </form>
    </section>
  );
}
