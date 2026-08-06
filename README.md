# aixel-apps-backup

Sauvegarde des 4 apps web AiXel (snapshots des déploiements live, récupérés le 5 août 2026),
en préparation de leur fusion en une seule app unifiée avec un moteur harmonique commun.

- `aixel-dragonimprovisor/` — app single-file, code source complet et lisible (pas de build step).
- `aixelmidicomposer/` — bundle Vite minifié, passé en beautifier pour rester lisible (source
  d'origine non retrouvée, pas de source map disponible sur le déploiement).
- `aixelharmonylab/` — idem, bundle beautifié (pas de source map disponible).
- `aixelmusicgenerator/` — idem, bundle beautifié (le `.js.map` annoncé par le serveur ne
  contenait en fait pas de vraie source map exploitable).

Chaque dossier a son propre README avec le détail.
