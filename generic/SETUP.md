# Setup: another agent (OpenCode, Codex, Gemini CLI, or similar)

This path gives you the method as one prompt, [`method.md`](method.md), plus the same report builder the Claude Code path uses.

## Be clear about what you lose

On Claude Code the protections are enforced by tool lists: a reader agent simply has no tool that writes, runs or sends. A prompt alone cannot do that. With this path, how safe a run is depends on what your agent lets you restrict.

Before you use it on anything that matters, check that your agent can do all of these:

1. **Run sub-agents with their own tool list.** The readers must have search and fetch and nothing else. If your agent cannot restrict a sub-agent's tools, an instruction hidden in a web page reaches an agent that can act on it.
2. **Keep the lead away from the web.** The lead should only ever see the readers' structured hand-backs.
3. **Deny by default.** No shell, no file writes outside one output folder, no browser with your logins.

If your agent cannot do the first, treat every report as unprotected: read only sources you would open yourself, and do not give the agent credentials, a shell, or anything it could damage.

## Install

1. Copy [`method.md`](method.md) into your agent as a skill, a command, a custom mode or a system prompt, whichever it supports.
2. Define three sub-agents with the tool lists and instructions under "The agents" in `method.md`. The full, tested definitions are in [`../claude-code/agents/`](../claude-code/agents/): they are plain Markdown and their bodies can be reused as prompts.
3. Copy the builder so reports can be built:

   ```bash
   cp -R ../claude-code/skills/investigate ~/investigate
   python3 ~/investigate/build_report.py path/to/report.json
   ```

   The builder needs only Python 3. It checks the report, computes the source scores, and writes `report.html` beside the JSON. The shape of `report.json` is in `references/report-schema.md`.

## What is not available here

- The image, video and post tools, and the live pane. They are Claude Code mods. Without them the method skips the media step and says so in the report.
- Any guarantee that the rules are followed. Read the report's "Limits and investigator bias" tab, and check what the agent actually did.
