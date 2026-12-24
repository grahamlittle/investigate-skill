# Setup: Claude Code (CLI or desktop app)

This path installs the full skill: the runbook, five restricted agents, the report builder, and two optional mods.

## What gets installed, and where

| Piece | Goes to | Needed? |
|---|---|---|
| `skills/investigate/` | `~/.claude/skills/investigate/` | Yes |
| `agents/inv-*.md` (five files) | `~/.claude/agents/` | Yes |
| `mods/investigate-media/` | a folder of your choice | Optional: images, video frames, posts on X, PDFs |
| `mods/investigate-pane/` | a folder of your choice | Optional: live activity pane, saves evidence files |

Reports are written to `~/Documents/investigations/`. Nothing else on your machine is changed.

## Prerequisites

- **Claude Code** with sub-agents (the Agent tool) and web search and fetch.
- **Python 3** for the report builder. It uses the standard library only.
- For the mods: a recent Claude Code that loads mods (function hooks). The film tool also needs **ffmpeg** and **ffprobe** on your PATH, and the PDF tool needs **poppler** (`pdfinfo`, `pdftotext`, `pdftoppm`; on macOS, `brew install poppler`). Both run their decoders in a sandbox on macOS only.

## Install the skill and agents

From this folder:

```bash
./install.sh
```

Or by hand:

```bash
mkdir -p ~/.claude/skills ~/.claude/agents
cp -R skills/investigate ~/.claude/skills/
cp agents/inv-*.md ~/.claude/agents/
```

Start a new Claude Code session so it picks up the skill and the agents.

## Install the mods (optional)

Read "What the mods do on your machine" below first. Mods run code.

1. Copy the two folders somewhere you keep:

   ```bash
   mkdir -p ~/.claude/mods-personal
   cp -R mods/investigate-pane mods/investigate-media ~/.claude/mods-personal/
   ```

2. Tell Claude Code to load them. Either start it with the folders named:

   ```bash
   claude --plugin-dir ~/.claude/mods-personal/investigate-pane --plugin-dir ~/.claude/mods-personal/investigate-media
   ```

   or add this to `~/.claude/settings.json`, with your own home folder written out in full, so every session loads them (the desktop app needs this form):

   ```json
   "env": {
     "CLAUDE_CODE_PLUGIN_DIRS": "/Users/you/.claude/mods-personal/investigate-pane:/Users/you/.claude/mods-personal/investigate-media"
   }
   ```

3. Start a new session.

Without the media mod the skill skips the image and video step, cannot read PDFs or posts on X, and says so in the report. Without the pane mod the lead saves the evidence files itself, which is slower.

## Use it

Type `/investigate` followed by the event, a link, or a claim. For example:

- `/investigate` then *"Did the Port Halden water trial cut child illness by 60%?"*
- `/investigate quick` for a single pass, when you want a first look.

What happens:

1. The lead restates the question, picks full or quick mode, and splits it into claims. For a contested event it **stops and shows you the claims** before any agent goes out. Reword them if you want.
2. Readers gather evidence, source vetters check who is behind each source, image and film examiners look at pictures and video.
3. One judge per wave gives verdicts on that wave's evidence alone. The lead merges them. An independent second pass reads everything without seeing any verdict.
4. A script builds `report.html`. Open it in a browser.

A full run uses about 30 agents and takes around an hour. A quick run uses about 10.

## Sites the agents cannot read

Major news sites, journals and social networks often block automated readers, and PDFs over 4 MB are not read. Two routes are yours:

- **`operator-media/`** inside the run folder: screenshots, a video file or a PDF you saved yourself. The image and film examiners and the readers can read them.
- **`operator-notes.md`** inside the run folder: text you copied from a page the agents could not reach. It is treated as untrusted source material that you collected.

The skill never asks for a password and never uses an account.

## What the mods do on your machine

**`investigate-media`** registers five read-only tools, used only by the skill's agents:

- `view_image`: fetches one image (JPEG, PNG, GIF or WebP, up to 4 MB) into memory, shows it to the agent, and reads the metadata embedded in the file. It is never written to disk. It can also read an image you placed in `operator-media/`.
- `view_video`: runs `ffprobe` and `ffmpeg` on one media file to take up to 8 still frames and any caption track. On macOS they run under `sandbox-exec`: no forking, no writing outside one temporary folder under `~/.claude/investigate-media-tmp/`, no reading under your user folders, no access to services on your own machine. Frames are deleted after they are shown. On other systems there is no sandbox and the tool says so in its output.
- `view_video_page`: for a YouTube or Vimeo page, fetches the site's public embed information and its preview images. The video is not downloaded or played.
- `view_post`: fetches the text, account name and date of one post on X through X's public embed service. No account is used.

- `read_pdf`: fetches one PDF (up to 4 MB) into memory and checks that it is a PDF. It then writes it to a temporary folder under `~/.claude/investigate-media-tmp/`, runs poppler's `pdfinfo` and `pdftotext` on it (and `pdftoppm` for up to 3 pages shown as pictures), and deletes it. The fetched bytes stay in the mod's memory for 20 minutes (three files at most), so that reading a long document a few pages at a time is one download; they are never left on disk and are gone when the session ends. On macOS the decoders run under the same `sandbox-exec` rules as the video tool, with all network access denied as well. It can also read a PDF you placed in `operator-media/`, which it reads in place and does not delete. On other systems there is no sandbox and the tool says so in its output. A PDF is a complex format and decoders have had security flaws: the sandbox is there so that a hostile file has nothing to reach, and you should keep poppler up to date.

All five refuse local and private network addresses. None posts, logs in, or sends anything about you.

**`investigate-pane`** opens a pane when the skill starts. It:

- watches the skill's own agents start and stop;
- reads `status.json` in the run folder;
- writes each agent's hand-back into the run's `evidence/` folder, with an index. That is the only thing it writes.

It makes no network calls and runs no commands.

## Updating

Replace the folders with newer copies and start a new session. Everything is plain Markdown, Python, HTML and TypeScript: read it, change it, make it yours.

## Uninstall

```bash
rm -r ~/.claude/skills/investigate ~/.claude/agents/inv-*.md ~/.claude/mods-personal/investigate-pane ~/.claude/mods-personal/investigate-media
```

and remove the `CLAUDE_CODE_PLUGIN_DIRS` line from your settings if you added it.
