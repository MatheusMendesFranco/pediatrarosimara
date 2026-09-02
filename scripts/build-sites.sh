#!/usr/bin/env bash
set -euo pipefail
script_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
if [[ "${SITES_ENV_READY:-}" != "1" ]]; then
  exec "${script_dir}/sites-env.sh" -- bash "$0" "$@"
fi
node "${script_dir}/validate-publication.mjs"
if [[ -d public/__qa ]]; then
  echo "Remove generated public/__qa before a delivery build." >&2
  exit 1
fi
timeout --signal=TERM --kill-after=10s 3m node_modules/.bin/vinext build
