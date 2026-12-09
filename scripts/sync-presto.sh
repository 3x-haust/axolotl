#!/usr/bin/env bash
# Rebuilds the Presto site and copies it into public/presto.
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
presto="${PRESTO_DIR:-$HOME/Personal/presto}"
(cd "$presto/site" && node build.mjs)
rm -rf "$root/public/presto"
cp -R "$presto/site/dist" "$root/public/presto"
echo "presto site copied"
