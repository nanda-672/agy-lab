#!/usr/bin/env bash
set -euo pipefail

for f in src/*.js test/*.js; do
  node --check "$f"
done
