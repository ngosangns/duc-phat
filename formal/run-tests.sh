#!/usr/bin/env bash
# Property tests over the real reader code. Needs web/node_modules and web/public/data.
set -euo pipefail
cd "$(dirname "$0")"
[ -f ../web/public/data/catalog.json ] || { echo "web/public/data is missing: run task web:data" >&2; exit 2; }
[ -d node_modules/fast-check ] || npm install --no-audit --no-fund
exec node --test tests/
