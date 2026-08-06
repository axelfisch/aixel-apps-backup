# AiXel Music Orchestrator (Music Generator)

Snapshot du site live (https://aixelmusicgenerator-g7wo.bolt.host/), récupéré le 5 août 2026.

Build Vite (bundle minifié). Un fichier `.js.map` semblait exister (HTTP 200) mais le
contenu retourné est en réalité la page `index.html` (fallback SPA de bolt.host) —
donc pas un vrai source map exploitable. `assets/index-aW-9h6mt.js` passé dans
js-beautify pour rester lisible/diffable : sauvegarde de travail, pas le code source
original.

3 fonctionnalités à en récupérer pour l'app unifiée : import audio universel + 
conversion auto WAV 16-bit/44.1kHz, générateur d'accords (majeur/mineur + lecture + 
export), et l'outil de mastering.

Poussé ici pour sauvegarde + accès de travail, à la demande d'Axel Fisch.
