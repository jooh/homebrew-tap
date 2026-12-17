#!/usr/bin/env bash
set -euo pipefail

git config user.name "github-actions[bot]"
git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
git add Formula/devcontainer-rs.rb

if git diff --cached --quiet; then
  last_commit="$(git log -1 --format=%ct)"
  if (( $(date +%s) - last_commit < 30 * 24 * 60 * 60 )); then
    echo "Homebrew formula already up to date"
    exit 0
  fi
  git commit --allow-empty -m "Keep tap release polling active"
else
  version="$(sed -n 's/^  version "\([^"]*\)"$/\1/p' Formula/devcontainer-rs.rb)"
  test -n "$version"
  git commit -m "Update devcontainer-rs to v${version}"
fi

git push origin HEAD:main
