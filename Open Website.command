#!/bin/zsh
cd "${0:A:h}" || exit 1
url=http://127.0.0.1:4321/
clinic_running() {
  curl -fs --max-time 2 "$url" | grep -q '<title>GENOME'
}
if ! clinic_running; then
  if [[ -s "$HOME/.nvm/nvm.sh" ]]; then
    source "$HOME/.nvm/nvm.sh"
    nvm use || exit 1
  fi
  if [[ ! -x node_modules/.bin/astro ]]; then
    npm ci || exit 1
  fi
  npm run build || exit 1
  npm run preview -- --host 127.0.0.1 --port 4321 || exit 1
fi
if clinic_running; then
  open "$url"
else
  echo "Could not reach GENOME at $url. Check the preview output above."
  exit 1
fi
