#!/bin/sh
# Installs the investigate skill and its five agents into ~/.claude.
# It does not install the mods and does not touch your settings: see SETUP.md.
set -eu

here="$(cd "$(dirname "$0")" && pwd)"
target="${CLAUDE_CONFIG_DIR:-$HOME/.claude}"

mkdir -p "$target/skills" "$target/agents"

if [ -e "$target/skills/investigate" ]; then
  echo "Found an existing $target/skills/investigate"
  echo "Move it aside first if you want to keep it, then run this again."
  exit 1
fi

cp -R "$here/skills/investigate" "$target/skills/"
cp "$here"/agents/inv-*.md "$target/agents/"

echo "Installed:"
echo "  $target/skills/investigate"
echo "  $target/agents/inv-reader.md inv-source-vetter.md inv-second-pass.md inv-image.md inv-film.md"
echo
echo "Start a new Claude Code session, then type /investigate."
echo "The mods are optional and are not installed by this script: see SETUP.md."
