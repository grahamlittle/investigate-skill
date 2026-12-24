# Investigate

<p align="center">
  <img src="docs/assets/inv-summary.png" alt="An investigation report: overall verdict, the three waves of readers, and claim counts" width="820">
</p>

<p align="center">
  <strong><a href="https://grahamlittle.github.io/investigate-skill/">▶ View the live page</a></strong> ·
  <strong><a href="https://grahamlittle.github.io/investigate-skill/example/report.html">Open the example report</a></strong>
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

<p align="center">
  <img src="docs/assets/inv-pane.png" alt="The live pane during a run: stage track, activity map with the lead in the centre, agents by wave, and the claims" width="420">
</p>

---

## What it cannot do

- **Hear.** No audio is heard and speech is not transcribed. Words come only from published transcripts and caption tracks.
- **Watch.** Video is seen as still frames, or as the few preview images a video site publishes.
- **Read everything.** Many news sites, official PDFs and social networks block automated readers. A report lists what was blocked.
- **Tell a good fake from the real thing.** Images are examined by looking. There is no forensic analysis and no reverse image search.
- **Be neutral by nature.** The model has defaults it cannot fully inspect. The report shows where they may have mattered; it cannot remove them.
- **Replace a person.** Nobody is contacted, nothing is verified on the ground, and no human checks the output.

---

## Which setup do I use?

| You use… | Go to | What you get |
|----------|-------|--------------|
| **Claude Code** (CLI or desktop app) | [`claude-code/`](claude-code/) | The full skill: quarantined agents, the report builder, and two optional mods (live pane, image and video tools) |
| **Another agent** (OpenCode, Codex, Gemini CLI, or similar) | [`generic/`](generic/) | The method as one prompt, plus the report builder. The protections depend on your agent's own sub-agent and tool controls |

Each folder has its own `SETUP.md`.

---

## The example

[`examples/hind-rajab/`](examples/hind-rajab/) holds a complete report on the death of Hind Rajab in Gaza City in January 2024: 15 claims, 29 sources, three waves, images and video-site previews examined. It was chosen because it is a hard case: recent, disputed, and argued over by parties on several sides.

It is published as the agents wrote it, with two disclosed differences listed in its own limits. **It is a sample of what the skill produces, not a finding by the author of this repository.** Its own limits section lists the many primary records the agents could not read. Read it with that in mind, and check any point at its source.

---

## Version

**0.1.0, an early preview.** Built and tested by one person over six runs. Expect changes. See [`CHANGELOG.md`](CHANGELOG.md) for what is in it, its known limits, and what has not been tested yet.

---

## Credit and licence

Created by **Graham Little**.

Licensed under the **MIT License**: see [`LICENSE`](LICENSE). Free to use, copy, modify and share; keep the copyright notice. The software is provided as is, with no warranty: you are responsible for how you use what it produces, including anything you publish about real people or organisations.
