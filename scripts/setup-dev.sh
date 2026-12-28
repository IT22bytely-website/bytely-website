#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
sh scripts/seed-env.sh
npm --prefix backend ci
npm --prefix frontend run build
echo 'Run npm --prefix backend start'
