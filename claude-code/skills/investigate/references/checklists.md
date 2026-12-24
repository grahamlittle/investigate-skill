# Checklists by event type

Places named here are starting points for readers, not authorities. Each is itself a source and gets vetted like any other. Prefer the record over anyone's description of it.

## Every event

- Primary record located and read (not coverage of it).
- Earliest appearance of each key figure, phrase, image and video. Who published first, and where did they say they got it.
- Origin trace: group coverage by the origin it repeats.
- Strongest contrary account from another side, country or language.
- Who has a stake: funders, parties, suppliers, governments, litigants. Stated as fact, without inferring intent.
- Changes over time: archive copies of key pages compared, silent edits noted.
- What was left out: facts in the primary record that coverage omits.

## Source vetting (the vetter's lookups)

- Domain registration date: `.com` / `.net` at `https://rdap.verisign.com/com/v1/domain/<domain>` (or `/net/v1/`); other endings at the registry's own RDAP service, whose address is in the IANA list `https://data.iana.org/rdap/dns.json` (the `.gov` one worked on a live run, the `.org` one refused); `https://rdap.org/domain/<domain>` as a last try (refused automated readers on both live runs).
- Unreadable PDFs: try the record's text or HTML version, the archive's record page (for NASA reports, the NTRS record), and one other host. List what was tried.
- First archive copy: `https://archive.org/wayback/available?url=<domain>&timestamp=19960101` (worked for some domains); `https://web.archive.org/cdx/search/cdx?url=<domain>&limit=1&output=json&fl=timestamp,original` (blocked on the first live run).
- A blocked lookup is recorded as "not obtained". It is never guessed, and `history` is not scored from it.
- Author's other works on the subject: books, campaigns, litigation, consultancy.
- Organisation registers: national company and charity registers, OpenCorporates, the Research Organization Registry (ror.org).
- People: ORCID, OpenAlex, employer staff pages, earlier bylines.
- Track record: press council and broadcast regulator rulings, court records, published corrections, fact-checking bodies (check they are themselves established and transparent about funding), encyclopedia page history for edit disputes.
- Ownership and funding: the site's own disclosure, then outside confirmation.

## News event

- Official records: minutes, filings, statements, logs, transcripts, original footage.
- Images: earliest copy found by search, original caption and credit, whether location and date match (landmarks, weather, signage, shadows described by the reader).
- Video: original upload, full length around the quoted clip, what comes immediately before and after.
- Quotes: full sentence and the next one, from the recording or transcript.
- Numbers: the table they came from, the denominator, the period.
- Limit to state: no file forensics is run; image history is traced by search only.

## Scientific claim

- The paper itself against the press release and the coverage: same numbers, same outcome, same population.
- Pre-registration (ClinicalTrials.gov, ISRCTN, OSF): registered primary outcome against the reported one.
- Effect size with its interval, sample size, subgroup or post-hoc status.
- Data and code availability; whether anyone has reproduced it.
- Consistency tests where the numbers allow: GRIM for means, duplicated values, impossible percentages.
- Figures: reused or duplicated images noted by post-publication reviewers.
- Retractions, corrections, expressions of concern (Retraction Watch database, Crossref), post-publication comment (PubPeer).
- Journal: indexed where, publisher record, peer review stated, time from submission to acceptance.
- Authors: affiliations confirmed, earlier retractions, conflicts of interest and funding.
- Replications and the best contrary study.

## Court decision

- The judgment or order itself from the court's own site or an official reporter; case number matches the docket.
- What the court was asked, what it decided, and what it said it was not deciding.
- Procedural stage: interim, first instance, appeal, final. Appeal status and deadlines.
- Dissents and concurrences.
- Coverage compared with the operative paragraphs.
- Parties' own statements treated as interested.
- Where concerns exist about the court itself: appointment disputes, recusals, findings by oversight bodies, each with proof and status.

## Historical event

- Primary documents: archives, contemporaneous records, dates of creation.
- When each account first appeared, and who produced it.
- How the account changed between periods and between countries.
- Present-day sources: who funds them, when they were set up.
- Forged or disputed documents: provenance chain, earliest reference to the document.
- State clearly where historians disagree and on what evidence.
