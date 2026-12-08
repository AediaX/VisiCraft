#!/bin/sh
cd "$(dirname "$0")"
echo "VisiCraft running at http://localhost:8080 (Ctrl+C to stop)"
(sleep 1; open http://localhost:8080 2>/dev/null || xdg-open http://localhost:8080 2>/dev/null) &
python3 -m http.server 8080 || npx --yes serve -l 8080 .
