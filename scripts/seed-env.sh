#!/bin/sh
set -eu
cd "$(dirname "$0")/../backend"
if [ ! -e .env ]; then
  umask 077
  cp .env.example .env
fi
