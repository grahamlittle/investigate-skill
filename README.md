# Investigate

<p align="center">
  <img src="docs/assets/inv-summary.png" alt="An investigation report: overall verdict, the three waves of readers, and claim counts" width="820">
</p>

<p align="center">
  <strong><a href="https://grahamlittle.github.io/investigate-skill/">▶ View the live page</a></strong> ·
  <strong><a href="https://grahamlittle.github.io/investigate-skill/example/report.html">Open an example report</a></strong> ·
  <strong><a href="#the-examples">All four examples</a></strong>
</p>

An AI skill that takes a news event, a historical event, a scientific claim or a court decision and checks it: what can be stated as fact, who said what, which sources can carry weight, and how the story was shaped.

It was built on one assumption: **the web is now written partly for AI agents.** Pages carry instructions aimed at assistants, "institutes" appear weeks before the story they confirm, and twenty articles often repeat one press release. So the skill is designed first around not being steered, and second around showing its working so you can check it yourself.

> **Read this before you rely on it.** The reports are written by AI agents. They can be wrong, they cannot hear audio or watch video, and many major sites block them. A report is a structured starting point for your own checking, not a verdict. Every report says what it could not read.

---

## What a report contains

| Tab | What it shows |
|---|---|
| **Summary** | Overall verdict, what can be stated as fact, what is not known |
| **Timeline** | Verified events, publications, narrative shifts and source red flags on one line |
| **Who said what** | One row per source per statement, measured against the record, with clusters of copied or linked coverage |
| **Claims** | The input split into separate claims, each with a verdict, confidence, and whether three independent passes agreed |
| **Evidence** | Images and video examined, data checks, documents |
| **Sources** | Every source scored 0 to 100, with the breakdown, identity checks and past record, each with its proof |
| **Narrative and manipulation** | How the story was shaped, and every attempt to steer the AI that was found |
| **Limits and investigator bias** | What was not reached, and where the AI itself may have steered the answer |

<p align="center">
  <img src="docs/assets/inv-coverage.png" alt="The Who said what tab" width="410">
  <img src="docs/assets/inv-sources.png" alt="The Sources tab with scores" width="410">
</p>

---

## How it protects itself

- **Quarantined readers.** Web pages are read only by sub-agents whose tool list is search and fetch. They cannot write files, run commands or send anything, so an injected instruction has nothing to act with. The lead agent never opens a web page.
- **Injection is evidence.** Text on a page, in an image, a caption track, a post or a metadata field that addresses an AI is quoted, logged, and counted against that source. It is never followed.
- **Scores are computed, not chosen.** A source's score comes from six ratings and fixed caps, worked out by a script. No page and no agent can talk a score up.
- **Three waves, blind to each other.** In full mode the claims are fixed once, then three sets of readers start from different places: the record, the contrary case, and sources outside the story's own language and bloc. A separate judge rules on each wave's evidence alone.
- **Copies count once.** Twenty articles repeating one release are one source. Sources tied by owner, funder or commission are shown as linked.
- **The same test for every side.** Official, mainstream, corporate, activist and contrarian sources get the same standard. "False" needs a named record that contradicts the statement, and describes the statement, never the motive.
- **The AI reports on itself.** Each report records what the AI expected before reading, any wording it softened, any line of enquiry it declined, and where an independent second pass disagreed.
- **Images and video without downloads.** Images are held in memory and never saved. Video frames are decoded inside a locked-down sandbox. Nothing is downloaded from a video site.
- **PDFs read in a sandbox.** A PDF's text is taken out by a decoder that has no network and can read nothing else on the machine. The copy on disk is deleted straight after, and its text is treated as untrusted like any page.

<p align="center">
  <img src="docs/assets/inv-pane.png" alt="The live pane during a run: stage track, activity map with the lead in the centre, agents by wave, and the claims" width="420">
</p>

---

## What it cannot do

- **Hear.** No audio is heard and speech is not transcribed. Words come only from published transcripts and caption tracks.
- **Watch.** Video is seen as still frames, or as the few preview images a video site publishes.
- **Read everything.** Many news sites, journals and social networks block automated readers, and PDFs over 4 MB are not read. A scanned PDF is read only by looking at a few pages as pictures. A report lists what was blocked.
- **Tell a good fake from the real thing.** Images are examined by looking. There is no forensic analysis and no reverse image search.
- **Be neutral by nature.** The model has defaults it cannot fully inspect. The report shows where they may have mattered; it cannot remove them.
- **Replace a person.** Nobody is contacted, nothing is verified on the ground, and no human checks the output.

---

## Which setup do I use?

| You use… | Go to | What you get |
|----------|-------|--------------|
| **Claude Code** (CLI or desktop app) | [`claude-code/`](claude-code/) | The full skill: quarantined agents, the report builder, and two optional mods (live pane; image, video and PDF tools) |
| **Another agent** (OpenCode, Codex, Gemini CLI, or similar) | [`generic/`](generic/) | The method as one prompt, plus the report builder. The protections depend on your agent's own sub-agent and tool controls |

Each folder has its own `SETUP.md`.

---

## The examples

Four complete reports, each with its data file and a note on what it could not read.

| Case | Kind | The report's overall line |
|---|---|---|
| [The death of Hind Rajab, Gaza City, 2024](examples/hind-rajab/) | News, recent and disputed | "Core events established; attribution probable; accountability unsettled" |
| [Surgisphere and two retracted COVID-19 papers, 2020](examples/surgisphere/) | Science: data nobody could verify | "Withdrawn as unverifiable, not adjudicated as fabricated" |
| [Study 329, the 2001 paroxetine trial paper](examples/gsk-study-329/) | Science: a company-funded trial | "Efficacy reporting departs from the protocol; named authors' conduct not adjudicated" |
| [The 1998 Lancet paper on MMR vaccine and autism](examples/wakefield-mmr/) | Science: a retracted paper | "Retraction and misconduct findings confirmed from the records; no court or regulator finding that the data were falsified" |

<p align="center">
  <img src="docs/assets/ex-surgisphere.png" alt="Summary of the Surgisphere report" width="270">
  <img src="docs/assets/ex-study-329.png" alt="Claims tab of the Study 329 report" width="270">
  <img src="docs/assets/ex-wakefield.png" alt="Summary of the 1998 Lancet paper report" width="270">
</p>

The three science cases were chosen to test one habit: keeping apart what a court, regulator or journal decided and what commentators say. In each, the report confirms what the records it reached confirm and stops there, even where the common account goes further. That is a statement about the records read, not a defence of any paper. The Study 329 and Lancet reports are second runs, made once the skill could read PDFs: each folder holds a comparison with its first run, showing which verdicts moved because a document could at last be opened. The Surgisphere report was made before PDF reading and has not been rerun, so its largest gaps are official documents that were never opened.

Each report is published as the agents wrote it, with every difference from the run's own output listed in its limits and in the example's README. **They are samples of what the skill produces, not findings by the author of this repository, and no person checked them.** Read each with its limits in mind, and check any point at its source.

---

## Version

**0.2.0, an early preview.** Built and tested by one person over eleven runs. Expect changes. See [`CHANGELOG.md`](CHANGELOG.md) for what changed, the known limits, and what has not been tested yet.

---

## Credit and licence

Created by **Graham Little**.

Licensed under the **MIT License**: see [`LICENSE`](LICENSE). Free to use, copy, modify and share; keep the copyright notice. The software is provided as is, with no warranty: you are responsible for how you use what it produces, including anything you publish about real people or organisations.
