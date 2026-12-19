# Entretien BforBank — QA Agile Front Épargne (v2)

Fiche de préparation interactive pour l'entretien **QA Agile Front Épargne** (tribe Épargne & Investissements, squad Front Épargne, groupe Crédit Agricole).

Version 2 du dossier : elle reprend la v1 (questions de la commerciale réécrites et ancrées sur le CV, lecture exigence par exigence de la fiche de poste, métier de l'épargne vérifié) et y ajoute des mises en situation, un examen blanc chronométré avec enregistrement vocal local, une répétition espacée type Leitner, un éditeur des mentions « ✎ à personnaliser », un thème clair, un mode hors-ligne et une vérification automatique du contenu.

**GitHub Pages :** https://atmantest.github.io/prep-entretien-bforbank-qa-flash/
**Mémo imprimable :** `memo-recto-verso.pdf` (recto : règles + déroulé + taxi ; verso : épargne + pièges + questions) — ou `memo.html` à imprimer.

## Ce que contient le site

| Section | Contenu |
|---|---|
| 01 Déroulé de l'entretien | 6 étapes avec timing, objectif, script, ce qu'ils évaluent, conseils de passage |
| 02 Le poste décodé | La fiche de poste traduite en questions, reliée aux preuves du CV (preuve acquise / à préparer / **manque assumé**) |
| 03 Pitchs à l'oral | Tour de table, présentation 1 min, Accor 5 min (paiement multi-devises), BRED 5 min (SQL + IA), Oodrive, missions courtes, conclusion + TJM |
| 04 Questions / réponses | **46 questions** : accroche 20 s, puces, exemple vécu, piège — filtrables par 6 thèmes, recherche plein texte. Nouveauté v2 : thème « mises en situation » (comment testeriez-vous un parcours Livret A chez nous ? go/no-go avec réserve, API en retard, anomalie post-prod…) et thème « profil & mission » (TJM, disponibilité, freelance, échec, anglais, banque en ligne) |
| 05 Tes questions au client | 18 questions classées par thème avec « ce que la réponse t'apprend » — cochables |
| 06 Épargne & BforBank | Produits 2026 (taux, plafonds, fiscalité), règles de gestion à tester, glossaire — vérifié le 19/12/2026 |
| 07 Complète ton dossier | Les 8 mentions ✎ avec un champ chacune (sauvegarde locale) + export JSON |
| 08 Entraînement | Flashcards en **répétition espacée** (5 boîtes Leitner, file du jour) + **examen blanc chronométré** (20 s d'accroche + 2 min, notation, historique des scores, micro optionnel stocké en local uniquement) |
| 09 Checklist & pièges | J-1, jour J, 10 pièges classés, mémo 6 lignes |

Tout est local : progression, champs ✎, cartes Leitner, historique d'examens et enregistrements vocaux vivent dans le `localStorage` du navigateur. Rien n'est envoyé sur le réseau (l'examen blanc n'utilise le micro que si tu cliques sur « Enregistrer »).

## Arborescence

```
index.html                 page unique (structure des sections)
memo.html                  mémo recto-verso (génère memo-recto-verso.pdf)
assets/style.css           design system v1 (palette du CV : #102333, #12A594, #D98A1F) + impression
assets/style2.css          v2 : thème clair, accessibilité, exam/Leitner/✎, impression
assets/d-meta.js           méta, règles d'or, déroulé, mapping fiche de poste
assets/d-pitches.js        pitchs à l'oral
assets/d-qa.js             30 questions/réponses (socle v1) + questions à poser
assets/d-qa2.js            16 questions v2 (mises en situation, profil) + thèmes + 2 questions à poser
assets/d-metier.js         fiche de poste, épargne & BforBank, checklist, mémo
assets/d-placeholders.js   les 8 champs ✎ à personnaliser
assets/app.js              rendu, navigation, Leitner, examen blanc, éditeur ✎, thème
assets/icons/              icônes 192/512 du manifest
manifest.webmanifest + sw.js   révision hors-ligne
scripts/validate.mjs       validation du contenu (mapping relié, réponses complètes…)
tests/site.test.mjs        30 tests Playwright (navigation → hors-ligne)
favicon.svg
.nojekyll                  pour GitHub Pages
entretien-bforbank-qa.pdf  dossier complet imprimable (80 p., généré depuis le site)
memo-recto-verso.pdf       mémo recto-verso A4
assets/preview.png         capture d'écran (README)
```

Aucune dépendance, aucun build pour le site lui-même. Ouvrir `index.html` suffit (le hors-ligne nécessite http) :

```bash
python3 -m http.server 8080   # puis http://localhost:8080
```

## Vérification automatique

```bash
node scripts/validate.mjs          # invariants de contenu (mapping relié, réponses, thèmes…)
npm i -D playwright                # une seule fois (tests)
node tests/site.test.mjs           # 30 tests : interactions, persistance, 390 px, hors-ligne
```

## Les mentions « ✎ à personnaliser »

Huit champs regroupés dans la section 07 du site — éditables depuis le site (sauvegarde automatique en local) avec export JSON à graver dans `assets/d-placeholders.js` si tu veux les figer :

- réussites chiffrées Accor et BRED en trois phrases ;
- temps gagné grâce à l'IA, en heures ou en pourcentage ;
- taille réelle des squads (Accor, BRED) ;
- un cas vécu où tu as challengé un PO / BA ;
- ta banque au quotidien et ce que tu as retenu du parcours BforBank ;
- ton TJM cible et ton plancher ;
- ton souvenir d'échec véridique.

Tant qu'un champ est vide, le ✎ reste visible sur le site. Rien n'est inventé à ta place.

## Sources et vérifications (19 décembre 2026)

- Fiche de poste `Fiche de poste - QA Agile Front Epargne.pdf`
- CV `CV Thasin Jahangir 2026 - update.pdf`
- Préparation commerciale `BforBank_Preparation_entretien_TJR.pdf` (Harington) — trame de départ
- `bforbank.com` (pages Livret A, LDDS, Livret Bfor+, épargne) — produits et offres en cours
- `economie.gouv.fr`, `service-public.fr`, `banque-france.fr` — taux au 1er août 2026 (Livret A et LDDS 1,7 %, LEP 2,5 %, CEL 1,0 %), plafonds, barème RFR du LEP 2026 (23 028 € pour 1 part)

Les taux réglementés de l'épargne sont révisés au 1er février et au 1er août : vérifie-les la veille de l'entretien. Un chiffre faux est pire qu'un chiffre absent.
