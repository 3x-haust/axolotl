#!/usr/bin/env bash
# Rebuilds the Presto site and copies it into site/presto.
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
presto="${PRESTO_DIR:-$HOME/Personal/presto}"
(cd "$presto/site" && node build.mjs)
rm -rf "$root/site/presto"
cp -R "$presto/site/dist" "$root/site/presto"
echo "presto site copied"
