# Changelog

All notable changes to this project are recorded here. Versions follow [semantic versioning](https://semver.org/). While the version is below 1.0.0, anything may change between releases.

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
