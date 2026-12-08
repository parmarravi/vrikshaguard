#!/bin/bash
# Double-click to run VrikshaGuard locally at http://localhost:3000
cd "$(dirname "$0")"
export PATH="/opt/homebrew/bin:/usr/local/bin:$HOME/.nvm/versions/node/$(ls $HOME/.nvm/versions/node 2>/dev/null | tail -1)/bin:$PATH"
if ! command -v npm >/dev/null 2>&1; then
  echo "Node.js is not installed. Install it from https://nodejs.org (LTS), then double-click this file again."
  read -n 1 -s -r -p "Press any key to close"; exit 1
fi
echo "Node $(node -v) found."
[ -d node_modules ] || { echo "Installing dependencies (first run only)..."; npm install --no-audit --no-fund || exit 1; }
( sleep 6; open "http://localhost:3000" ) &
echo "Starting VrikshaGuard at http://localhost:3000  (close this window or press Ctrl+C to stop)"
npm run dev
