#!/usr/bin/env bash
set -euo pipefail

script_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
project_root="$(cd "${script_dir}/.." && pwd)"
cd "${project_root}"

# Workers Builds must generate the Vite/Cloudflare deploy configuration,
# rather than trigger Wrangler auto-detection of the native Next.js build.
if [[ "${WORKERS_CI:-}" == "1" ]]; then
  exec bash "${script_dir}/build-sites.sh"
fi

if [[ -d "public/__qa" ]]; then
  echo "Remove generated public/__qa before a delivery build." >&2
  exit 1
fi
node "${script_dir}/validate-publication.mjs"
echo "Building native Next.js for Hostinger: output .next/"
NEXT_TELEMETRY_DISABLED=1 node node_modules/next/dist/bin/next build
node "${script_dir}/verify-next-output.mjs"
