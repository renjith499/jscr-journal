# JSCR connected research and reproducibility programme

Each article is a node. The catalogue displays recorded directed relationships from an originating paper to a selected study and then to linked, published extensions or independent replication papers. Suggested ideas are **not** published articles and must not be counted as such.

## Add a relationship to any future article

Add a research block in the Markdown YAML front matter before the closing `---` line.

```yaml
research:
  contribution: "Brief description of what this particular paper adds."
  parents:
    - slug: "existing-jscr-article-slug"
      relation: "extends"
      note: "What has been carried forward and changed."
    - title: "Exact title of an external source paper"
      year: "2024"
      url: "https://doi.org/REPLACE-WITH-VERIFIED-DOI"
      relation: "validates"
      note: "Explain the specific relationship."
  ideas:
    - title: "Proposed investigation"
      note: "Describe the research question or experimental check."
  requestItems:
    - "Input files and model geometry"
    - "Boundary conditions"
    - "Source code and validation data"
  materialsNote: "Actual inventory, version, permissions and availability."
```

Internal links are resolved by article slug; the catalogue automatically identifies a later article as a published follow-up when its parents include the earlier slug. External roots must have a verified citation and HTTPS URL. Available relation types: `extends`, `reproduces`, `validates`, `corrects`, `compares`, `builds_on`. Do not label numerical comparison as independent experimental validation. Remove example placeholders before committing. Avoid cycles. The UI will allow navigating to any internal parent or follow-up and reading the article.

## Manual request and compensation operations

The request form opens a prepared email to research@desyngo.com, or copies it for the visitor to send. It does not send automatically, store personal details, generate invoices, process payments or grant downloads. Confirm actual files and redistribution permissions first; maintain an inventory with filenames, software versions, dependencies, references, and any commercial-license requirements. Keep essential methods accessible. Share review evidence without requiring a payment for convenience packaging.

Record the following privately before any sale or author payout:

- Article slug and version, approved source files, and the relevant author identity/contribution evidence.
- Authors' approved sharing permission, reuse conditions and agreed co-author allocation.
- Disclosed total fee, applicable charges, author share and JSCR share, and delivery/refund terms.
- Payment receipt, material delivery record, and verified author payout records.
- If funded, pre-agreed independent reviewer honorarium, completed review, expertise/conflict-of-interest check, and payout record. Never link payment to favourable findings or acceptance.

The author share is determined individually per article. Honoraria are separately agreed and subject to funding. AI assistance is allowed with appropriate disclosure and human responsibility; assess genuine contribution using recordable evidence, not automated writing-style detection. Do not create an "authenticated" or "reproduced" badge without documented independent verification.

Before publishing real package prices or accepting payments, finalize the commercial and editorial policies, ensure rights to distribute all files, and implement secure private order records. Do not place private or paid files in the public article GitHub repository. The initial programme has no automatic payments, eligibility determination, verified badges or payout promises.
