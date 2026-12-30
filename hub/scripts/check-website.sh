#!/usr/bin/env bash
set -euo pipefail
base="http://127.0.0.1:3593"
node_modules/.bin/next start -H 127.0.0.1 -p 3593 &
server=$!
trap 'kill "$server" 2>/dev/null || true' EXIT
curl -fsS --retry 10 --retry-delay 1 --retry-connrefused "$base/" -o /dev/null
kill -0 "$server"

check() {
  local body
  body=$(curl -fsS --max-time 30 "$base$1")
  if ! grep -Fq "$2" <<<"$body"; then
    echo "Missing expected content on $1" >&2
    exit 1
  fi
  echo "OK $1"
}

check / 'Private AI for your team'
check /project 'One private AI service'
check /blog 'Bloc Blog'
check /blog/rethinking-local-ai-engine 'BlogPosting'
check /docs 'TechArticle'
check /installation 'Bloc V1'
check /registry 'Model Registry'
check /updates 'Changelog'
check /robots.txt 'sitemap.xml'
check /llms.txt '/project'
check /llms-full.txt 'Bloc V1 documentation'
check /sitemap.xml '/project</loc>'
check /sitemap.xml '/docs</loc>'
check /sitemap.xml '/blog/rethinking-local-ai-engine</loc>'
curl -fsS "$base/share" -o /dev/null
