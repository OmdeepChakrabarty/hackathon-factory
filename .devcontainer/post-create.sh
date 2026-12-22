#!/usr/bin/env bash
set -euo pipefail

echo "==> Installing OpenCode (v2, official installer)"
curl -fsSL https://opencode.ai/v2/install | bash -s -- --no-modify-path

echo "==> Installing global CLIs: Vercel, CodeGraph, agent-browser"
npm install -g vercel
npm install -g @colbymchenry/codegraph
npm install -g agent-browser

echo "==> Installing Chrome for Testing and Linux system libraries"
# Runs as root in root containers; uses sudo for the non-root devcontainer user.
agent-browser install --with-deps

echo "==> Wiring CodeGraph into OpenCode (global config)"
codegraph install --target=opencode --yes

echo "==> Adding OpenCode's bin directory to PATH"
OPENCODE_BIN_DIR="$HOME/.opencode/bin"
for rc in "$HOME/.bashrc" "$HOME/.profile"; do
  touch "$rc"
  if ! grep -Fq ".opencode/bin" "$rc"; then
    printf '\nexport PATH="%s:$PATH"\n' "$OPENCODE_BIN_DIR" >> "$rc"
  fi
done

echo "==> Tool versions"
"$OPENCODE_BIN_DIR/opencode" --version || true
vercel --version || true
codegraph --version || true
agent-browser --version || true
node --version
python3 --version
gh --version | head -n 1
