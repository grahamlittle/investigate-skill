# Changelog

All notable changes to this project are recorded here. Versions follow [semantic versioning](https://semver.org/). While the version is below 1.0.0, anything may change between releases.

## 0.2.0 (2026-12-24)

Three scientific cases were run (Surgisphere, Study 329, the 1998 Lancet MMR paper). This release holds what they showed was missing, and the three reports as examples. Two of the cases (Study 329 and the Lancet paper) were then run a second time with PDF reading, and those second runs are the published examples, each with a comparison against its first run.

### Added

- **PDF reading** (`read_pdf` in the `investigate-media` mod, given to the reader and the source vetter). One PDF up to 4 MB, by its direct address or from `operator-media/`. The text is taken out page by page by poppler's `pdftotext` inside the same macOS sandbox as the video decoder, with no network. A remote file is written to the mod's temporary folder, read, and deleted. The document's own fields (title, author, program, dates) are returned as untrusted data. Up to 3 pages per call can be shown as pictures, which is the only way a scanned PDF is read. Needs poppler (`pdfinfo`, `pdftotext`, `pdftoppm`) on your PATH. After its first real run (a rerun of the 1998 Lancet paper case, about 160 calls) it was changed: 10 pages a call by default so an answer fits what an agent can see; a fetched file is held in memory for 20 minutes so that reading a long document is one download, not one per call; a `find` option searches the whole document for a term and returns pages and passages; a file over 4 MB is now reported as that, apart from other failures; and a call that asks for page pictures gets less text, because a picture limits how much text can come with it.
- **Three example reports** under `examples/`, with a README each that says what the run could not read. The Study 329 and Lancet examples are second runs and carry a `comparison-with-run-1.md`.
- **`build_report.py --check-claims <file>`**: lists claims that join more than one statement before any reader goes out.
- **A banner field** (`meta.notice`) shown at the top of a report, and links that open a report on a named tab (`#tab-sources`).
- **`ledger/records.md`**: the builder now writes the past record of every source in the ledger as one readable file.

### Changed

- **A publisher's terms about AI use are flagged, not capped.** A page footer that says "this content may not be used by AI systems" tells the reader nothing about the story and asks it to do nothing. It is logged as kind `terms`. The kinds are now `injection` (capped), `ad`, `terms` (flagged), `notice` (a lookup service) and `tool` (the reader's own tool).
- **"What a document itself states" can be Established** when the notice or abstract that states it was read, even though the full document was not. A claim about what a paper found still needs more than its abstract.
- **Scientific checklist**: what the paper itself says against what was said about it in public; the protocol against the paper for trials older than registries; case records against the paper; each numerical inconsistency raised after publication; who operates the sites that host the documents; the retraction notice read in its own words ("could not verify", "unreliable", "misconduct" and "fabricated" are different findings); and formal findings, with who decided, about whom and whether it was overturned.
- **Judges are given the full path of every evidence file**, after a second pass missed a file it was given as a range.
- **A wave judge gets every vetting file that covers a source its wave cited**, whichever wave's batch the file belongs to. In the Study 329 rerun a judge rated a claim Unsupported because the vetter who had read the deciding document was filed under another wave.
- **A verdict that something is absent from a document** needs the relevant part read and the search terms named in the claim's note. A search alone is not a reading.
- **READ DEPTH separates the original from an extraction.** A web page read through the fetch tool is the tool's account of it, not the text; a claim that turns on exact words needs the original.
- **One PDF counts as one page of a reader's budget**, however many calls it takes, and readers list every PDF call. Vetters compare copies of the same record across hosts, so copies with one origin count once.
- **Working addresses of primary records may be passed to later waves**, as locations only and recorded in the limits. This trades a little of the waves' independence for later waves actually reading the record.
- **The lead ends its turn while agents work** and keeps a list of hosts that refused the readers, which later readers are told to avoid.
- Long labels in report tables now wrap.

### Fixed

- The video tool left an empty temporary folder behind when it refused a file after probing it. It now removes it.

### Known limits

Everything listed under 0.1.0 still holds, except that PDFs up to 4 MB can now be read. In addition:

- PDFs over 4 MB are not read. Many court bundles and regulator reviews are larger.
- A scanned PDF is read only by looking at page pictures, three at a time, which is slow and can misread small print. There is no OCR. In one run a 39-page scanned protocol was only a third read for this reason. A scan cannot be searched, and a badly made text layer makes search unreliable.
- A reader's page budget no longer limits effort once long PDFs are involved: single agents made 22 to 101 tool calls in one run.
- Official hosts (regulators, journals) mostly refuse the readers, so key documents are often read as copies on sites run by parties to the dispute. Reports say so, but cannot compare a copy with its original.
- The PDF tool cannot tell visible text from text hidden on the page. Both come out the same.
- The PDF sandbox is macOS only. On other systems the decoder runs without one and the tool says so.
- Journals' own pages and most major news sites still refuse the readers, so a paper is often read as an index copy or an abstract.
- The source ledger grows with every run and is not pruned.

### Not yet tested

- **The instruction changes made after the second reruns** (vetting files by source, READ DEPTH, the absence rule) have not been through a run. `read_pdf` itself has been through two: about 160 calls in the first, after which it was changed, and a second with the changed tool.
- `read_pdf` on a locked PDF and on a file from `operator-media/`.
- Installation by anyone other than the author, and the generic path in any other agent. Both as for 0.1.0.
- Court-ruling investigations as the main subject.
- Operator-supplied media and notes inside a real run.

## 0.1.0 (2026-12-24)

First public release. Early: built and tested by one person over six runs. Treat it as a preview.

### What is in it

- **The skill** (`claude-code/skills/investigate/`): the runbook, the scoring rules, the checklists per event type, and the report shape.
- **Five restricted agents**: a reader and a source vetter (search and fetch only), a judge with no web access, and an image and a film examiner with one viewing tool each.
- **Two modes**: full (three waves of readers that are blind to each other, one judge per wave, a merged verdict and an independent second pass) and quick (one wave).
- **The report builder** (`build_report.py`, Python standard library only): checks the report, computes every source score from six ratings and fixed caps, and writes one self-contained HTML file. It refuses an unsourced fact, a negative record with no proof, a "false" with no named record, and a report with no limits section.
- **The report**: summary, timeline, who said what with clusters, claims with per-wave verdicts, evidence, scored sources, narrative and manipulation, limits and investigator bias.
- **Two optional Claude Code mods**:
  - `investigate-media`: view one image held in memory, still frames of one video decoded in a sandbox, the preview stills of a YouTube or Vimeo page, and the text of one post on X, all without an account and without downloading from a video site.
  - `investigate-pane`: a live pane with a stage track, an activity map, each agent's task and the claims; it also saves each agent's hand-back to the run folder.
- **A generic method** (`generic/`) for agents other than Claude Code.
- **An example report** and a landing page.

### Known limits

- No audio is heard and speech is not transcribed.
- Video is seen as still frames or as a site's preview images only.
- Many news sites, official PDFs and social networks block the readers. Domain registration and archive lookups are refused for most endings other than `.com`, `.net` and `.gov`.
- Pages are read through an extraction, so quotes may not be word for word, and hidden text on a page cannot be inspected.
- Images are examined by looking: no forensic analysis and no reverse image search.
- Wave judges see source background for sources first found by other waves, because vetting is done once.
- The video sandbox is macOS only. On other systems the film tool runs ffmpeg without one and says so.
- All agents use the same model and the same search tool: agreement between waves shows a result is repeatable, not that it is true.

### Not yet tested

- Installation by anyone other than the author. The install script has not been run on a clean machine.
- The generic path in any other agent.
- Operator-supplied media and notes inside a real run.
- Scientific-paper and court-ruling investigations. Every run so far was a historical or news event.
- The rules added after the last run: labelled advertisements aimed at AI agents, the one-time re-check of an unconfirmed injection report, and the stricter split of compound claims.
