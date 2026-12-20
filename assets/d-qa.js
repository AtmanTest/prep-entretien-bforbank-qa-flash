/* =========================================================================
   Données — banque de questions / réponses (questions déjà posées chez BforBank
   + questions probables). Chaque réponse : accroche courte, points, exemple vécu,
   piège à éviter.
   ========================================================================= */
Object.assign(window.PREP, {
  themes: [
    { id: "all", label: "Toutes" },
    { id: "mobile", label: "Tests mobiles" },
    { id: "recette", label: "Recette & méthode" },
    { id: "anomalies", label: "Anomalies, API & données" },
    { id: "ia", label: "IA, équipe & métier" }
  ],

  qa: [
    /* ---------------------------------------------------------------- MOBILE */
    {
      id: "q-mobile-devices", theme: "mobile",
      q: "Comment testes-tu une app native : émulateurs, appareils physiques ou BrowserStack ? Quelles différences entre iOS et Android ?",
      short: "« Les trois, mais chacun pour une raison précise : les appareils physiques pour le matériel et le réseau réel, BrowserStack pour la couverture des modèles et versions d'OS, les émulateurs pour la mise au point. »",
      points: [
        "<b>Émulateur / simulateur</b> : rapide, pratique pour déboguer et rejouer un scénario, mais il ne reproduit ni le matériel ni le réseau réel.",
        "<b>Appareil physique</b> : indispensable pour les notifications push, la biométrie, le NFC, la caméra, les capteurs, les performances et les vraies coupures réseau.",
        "<b>BrowserStack</b> (appareils réels dans le cloud) : pour élargir la matrice — modèles, versions d'OS, tailles d'écran.",
        "<b>Android</b> : forte fragmentation (Samsung, Pixel, Xiaomi…), surcouches constructeurs, bouton retour et gestes, permissions à l'exécution, canaux de notification (Android 8+), restrictions d'arrière-plan et de batterie, distribution par pistes de test Play Store.",
        "<b>iOS</b> : peu de modèles mais plusieurs versions d'OS et tailles d'écran, permissions, APNs, TestFlight (builds internes / externes, 90 jours), pas de bouton retour physique, gestes de navigation.",
        "<b>Comment je choisis</b> : je croise les analytics clients (versions d'OS et appareils les plus utilisés) avec le risque de la fonctionnalité — 2 ou 3 appareils physiques pour les parcours critiques, BrowserStack pour le reste."
      ],
      example: "Accor : appareils réels + BrowserStack, builds TestFlight, Crashlytics pour les crashs.",
      trap: "Dire « l'émulateur suffit » ou « on teste tous les appareils ». Personne ne teste tout : on priorise par risque et par usage réel."
    },
    {
      id: "q-mobile-push", theme: "mobile",
      q: "Comment testes-tu l'installation, les mises à jour, les notifications push et les connexions dégradées ?",
      short: "« Pour chacun : le chemin nominal, les cas limites et l'état de l'appareil. Une push ne se teste pas seulement app ouverte ; une mise à jour ne se teste pas seulement en installation propre. »",
      points: [
        "<b>Installation</b> : première installation, écran des permissions (accepter, refuser, « plus tard »), création de compte, version minimale d'OS, stockage faible.",
        "<b>Mise à jour</b> : installation de la version précédente (N-1 et N-2) puis mise à jour par-dessus — session conservée, données migrées, pas de crash au premier lancement ; mise à jour interrompue, retour arrière, changement de version d'OS.",
        "<b>Notifications push</b> : permission accordée / refusée / révoquée dans les réglages ; app au premier plan, en arrière-plan, fermée ; contenu, badge, lien profond vers le bon écran ; doublons, notification expirée, plusieurs appareils, désinscription ; environnement de test (sandbox APNs) vs production.",
        "<b>Connexions dégradées</b> : mode avion, bascule Wi-Fi → 4G en pleine action, réseau lent (Network Link Conditioner, bridage Charles Proxy), timeout, nouvel essai, appel entrant qui interrompt, messages d'erreur clairs, aucune opération dupliquée (idempotence).",
        "<b>Résilience de l'app</b> : mise en arrière-plan, fermeture forcée, reprise — l'utilisateur retrouve-t-il son état ?"
      ],
      example: "Accor : push de confirmation de réservation (app ouverte, en arrière-plan, fermée), reprise après arrêt forcé, installation et mise à jour des apps iOS / Android.",
      trap: "Tester la push uniquement app ouverte — le cas facile. Les vrais bugs sont app fermée, permission refusée et appareil sans jeton push."
    },
    {
      id: "q-mobile-network", theme: "mobile",
      q: "Comment vérifies-tu les échanges réseau d'une app mobile ? Utilises-tu Charles Proxy ?",
      short: "« Oui : sous Charles Proxy je lis la requête et la réponse — endpoint, en-têtes, payload, code HTTP — ce qui me permet de dire si le défaut est côté app, côté API ou côté données. »",
      points: [
        "Mise en place : proxy HTTPS sur le poste, certificat installé sur l'appareil, puis lecture du trafic de l'app.",
        "Ce que je vérifie : la méthode et l'endpoint appelés, les en-têtes (jeton, version d'app), le corps de la requête et de la réponse, le code HTTP (200, 400, 401, 403, 500), le format et les temps de réponse.",
        "Le lien avec la base : quand le doute persiste, je recoupe la réponse de l'API avec une requête SQL sur les données.",
        "<b>Le cas bancaire à connaître</b> : si l'application fait du <b>certificate pinning</b>, Charles ne déchiffre rien. Ce n'est pas un échec : on passe par les logs de l'app, un build de recette, ou les outils prévus par l'équipe. Savoir le dire montre que tu connais le sujet sécurité.",
        "Recoupement avec Crashlytics pour les crashs et les erreurs non gérées."
      ],
      example: "Accor : analyse des échanges réseau et API sous Charles Proxy pour qualifier les anomalies avant de les ouvrir.",
      trap: "Promettre qu'on va « tout voir » avec Charles sur une app bancaire sans mentionner le pinning."
    },
    {
      id: "q-mobile-e2e", theme: "mobile",
      q: "Comment déroules-tu un scénario end to end mobile ?",
      short: "« Du lancement de l'app à l'écran de confirmation, en traversant les écrans, les API et les transitions d'état — puis je rejoue le même scénario dans les conditions dégradées. »",
      points: [
        "Je pars du <b>parcours utilisateur</b>, pas de l'écran : connexion → recherche → disponibilité → chambre / tarif / options → devises → paiement → confirmation.",
        "Je prépare mes <b>jeux de données</b> : compte de test, moyen de paiement de test, hôtel et tarif, devise.",
        "Je note les <b>points de contrôle</b> à chaque étape : affichage, montant, message, notification, état de la réservation dans le back.",
        "Je décline le scénario en <b>variantes</b> : cas passant, cas d'erreur (refus, timeout, 3DS échoué), interruption (app en arrière-plan, appel entrant, réseau coupé), reprise.",
        "Je le rejoue sur <b>plusieurs appareils et versions</b> quand le parcours est critique, et je le formalise en Gherkin pour qu'il soit relisible par le PO.",
        "Le scénario E2E est aussi ma base de <b>non-régression</b> : je le maintiens dans le référentiel à chaque évolution du parcours."
      ],
      example: "Accor : parcours réservation complet, jusqu'au paiement multi-devises et à la push de confirmation.",
      trap: "Un E2E qui ne vérifie que l'affichage des écrans. Le E2E doit vérifier l'état final côté back (réservation créée, paiement encaissé, notification envoyée)."
    },

    /* --------------------------------------------------------------- RECETTE */
    {
      id: "q-3amigos", theme: "recette",
      q: "Quel est ton rôle dans les 3 Amigos ? Rédiges-tu toi-même des tests d'acceptation en Gherkin ? Peux-tu donner un exemple ?",
      short: "« Dans les 3 Amigos, je suis celui qui pose la question gênante avant que le code n'existe : qu'est-ce qui se passe si… ? Et oui, je rédige les scénarios Gherkin moi-même. »",
      points: [
        "<b>Les 3 Amigos</b> = le métier (PO / BA), le développement, et le test. On relit la US ensemble avant de la développer, pour aligner ce qu'on comprend et ce qu'on va vérifier.",
        "<b>Mon rôle</b> : challenger la testabilité, sortir les cas limites, les règles de gestion et les cas d'erreur oubliés, et transformer les critères d'acceptation en scénarios d'acceptation.",
        "<b>Deux formats</b> : classique (étapes / résultat attendu) quand il n'y a pas d'automatisation ; <b>Gherkin</b> (Étant donné / Quand / Alors) quand le scénario est candidat à l'automatisation ou doit être relu par le métier.",
        "<b>Exemple Gherkin</b> : « Étant donné un client avec un Livret A au plafond de 22 950 €, quand il demande un versement de 100 €, alors le versement est refusé avec le message X et le solde reste inchangé. »",
        "Je vérifie ensuite que chaque scénario est <b>lié à la US</b> dans l'outil (Xray ici, Squash chez vous) pour mesurer la couverture."
      ],
      example: "Accor : formalisation Gherkin des scénarios du parcours de réservation ; j'écrivais les cas passants et les cas d'erreur (paiement refusé, devise, interruption).",
      trap: "Réciter la définition du 3 Amigos sans raconter un atelier réel. Donne le problème, ce que tu as soulevé, ce qui a changé dans la US."
    },
    {
      id: "q-challenge", theme: "recette",
      q: "Raconte un cas où tu as challengé le PO ou le PM sur une user story.",
      short: "« Je le fais quand la US est ambiguë sur une règle de gestion ou quand elle oublie un cas limite qui aurait coûté cher après la mise en production. »",
      points: [
        "Le format à utiliser : <b>situation → ce que j'ai repéré → ce que j'ai proposé → le résultat</b>.",
        "Cette question mesure deux choses : est-ce que tu comprends le métier, et sais-tu dire non sans être désagréable.",
        "Tu peux t'appuyer sur : une règle de plafond ou de minimum ignorée, un cas de devise ou d'arrondi, une mise à jour de version qui casse les données, une reprise de données sans contrôle d'intégrité.",
        "<span class='todo'>À toi de choisir UN souvenir précis</span> — prépare-le ce soir, avec le nom de la US, le mot exact du PO et ce qui a été changé.",
        "La bonne conclusion n'est pas « j'ai eu raison », c'est « la US a été précisée avant le développement » : pas de retravail."
      ],
      example: "Angle BRED : « Un cas de reprise de données où la règle de gestion n'était pas écrite dans la US ; j'ai posé la question au BA avec un exemple chiffré, la règle a été ajoutée aux critères d'acceptation. » <span class='todo'>à réécrire avec TES faits.</span>",
      trap: "Répondre par une généralité (« je challenge toujours ») ou casser du sucre sur le PO. Raconte le problème, pas la personne."
    },
    {
      id: "q-strategie", theme: "recette",
      q: "Comment construis-tu une stratégie de test et valides-tu une évolution ? Comment relies-tu les cas de test aux user stories ? Connais-tu Squash ?",
      short: "« Je pars du risque : ce qui peut casser et ce que ça coûterait. Je décline ensuite en plan de test, cas de test rattachés aux US, campagnes, et critères d'entrée et de sortie. »",
      points: [
        "<b>Stratégie</b> : périmètre, objectifs, risques (par fonctionnalité et par impact métier), niveaux et types de tests, environnements, données, moyens, planning, critères d'entrée et de sortie.",
        "<b>Par risque</b> : ce qui est critique et/ou complexe est testé à fond et systématiquement en non-régression ; le reste est testé plus légèrement.",
        "<b>Traçabilité</b> : chaque cas de test est rattaché à une US / exigence dans l'outil (Xray, Zephyr, TestRail, Squash), ce qui donne une <b>matrice de couverture</b> : quelles exigences sont couvertes, par quels cas, et quelles exigences ne le sont pas encore.",
        "<b>Valider une évolution</b> : reprise de la TNR ciblée + tous les cas liés à la US + tests exploratoires sur les zones d'ombre, jusqu'aux critères de sortie (taux de couverture, anomalies bloquantes = 0, critères du PV).",
        "<b>Squash</b> : je ne l'ai pas pratiqué. C'est un outil de gestion des tests qui structure : projet → exigences → cas de test → campagnes → exécutions → anomalies. C'est la même logique que Xray et Zephyr, que j'utilise depuis des années, et la prise en main se fait en quelques jours.",
        "<b>Xray / Zephyr / TestRail / TestLink</b> : tous pratiqués — le vocabulaire change, la logique non."
      ],
      example: "BRED : cas de test et cahiers de recette rattachés aux US sous Xray / Jira. Oodrive : critères d'entrée et de sortie et modèles de plans de test.",
      trap: "Répondre « je fais un cahier de recette » sans parler de risque ni de critères de sortie. C'est la stratégie qui est évaluée."
    },
    {
      id: "q-squash", theme: "recette",
      q: "Connais-tu Squash ?",
      short: "« Je ne l'ai pas utilisé. Je connais Xray, Zephyr, TestRail et TestLink — c'est la même logique : exigence, cas de test, campagne, exécution, anomalie. Je le prends en main rapidement. »",
      points: [
        "Définition en une phrase : <b>Squash TM</b> est un outil open source de gestion des tests (projet → exigences → cas de test → campagnes → exécutions → anomalies), qui se connecte à Jira ou GitLab pour les anomalies.",
        "Le vocabulaire Squash : <b>exigence</b> (= US / SFD), <b>cas de test</b> (étapes + résultat attendu), <b>script</b> (auto ou manuel), <b>pas de test</b>, <b>campagne</b> (sélection de cas + date d'exécution), <b>suite</b>, <b>exécution</b> (statuts : succès, échec, bloqué, non exécuté), <b>anomalie</b> remontée dans l'outil de suivi.",
        "Ce que ça change par rapport à Xray : la même chose se fait dans des écrans séparés au lieu d'être dans Jira ; le vocabulaire « exigence / pas de test / suite » est propre à Squash.",
        "Ma promesse crédible : « Donnez-moi l'accès à votre campagne existante, je suis autonome sur la création et l'exécution de cas en deux ou trois jours, et j'importe mes premières campagnes dans la semaine. »",
        "Ne jamais prétendre le connaître : la question est un test d'honnêteté autant que de compétence."
      ],
      example: "Chez BRED : Xray sur Jira, des centaines de cas liés aux US. Chez Oodrive : Zephyr, avec le workflow de gestion des anomalies construit par mes soins.",
      trap: "Dire « oui, je connais » puis être pris sur le vocabulaire (pas de test, suite, exigence)."
    },
    {
      id: "q-campagne", theme: "recette",
      q: "Comment organises-tu une campagne de tests, choisis-tu quoi automatiser et maintiens-tu ton référentiel de non-régression ? Certaines équipes font surtout du manuel : montre que tu es à l'aise sur cette partie.",
      short: "« Une campagne, c'est un périmètre, un ordre et des critères de sortie. Je commence par le risque et par ce qui est nouveau, puis je rejoue la non-régression des zones touchées. »",
      points: [
        "<b>Préparer</b> : objectif de la campagne, périmètre (US, correctifs, versions), environnements et données, liste des cas (fonctionnels, TNR, compatibilité, E2E), ordre d'exécution (smoke test d'abord, puis bloquants, puis le reste).",
        "<b>Critères d'entrée / de sortie</b> : version déployée et stable sur l'environnement, jeux de données prêts / plus d'anomalie bloquante ouverte, taux de couverture cible, PV signé.",
        "<b>Exécuter</b> : je note chaque résultat, les preuves (capture, log, trace réseau), je remonte les anomalies le jour même et je tiens l'avancement au daily.",
        "<b>Quoi automatiser</b> : les scénarios <b>stables</b>, <b>répétitifs</b>, <b>critiques</b> et <b>déterministes</b> (TNR de référence, calculs de règles de gestion comme un plafond ou un arrondi, API). Je garde en manuel ce qui est exploratoire, visuel, très changeant ou lié à un jugement humain.",
        "<b>Référentiel TNR</b> : je le maintiens à chaque sprint — j'ajoute les cas issus des correctifs, je retire les scénarios obsolètes, je le réexamine lors de la rétrospective de release, et je le rattache aux fonctionnalités pour pouvoir ne rejouer que ce qui est impacté.",
        "<b>Le manuel</b> reste central : tests exploratoires, cas limites non automatisables, vérification visuelle. La valeur ajoutée d'un QA est dans le jugement, pas dans le nombre de clics."
      ],
      example: "Accor : campagnes fonctionnelles, TNR et compatibilité iOS/Android ; Oodrive : TNR automatisée avec Ranorex sur les versions majeures.",
      trap: "Opposer manuel et automatique. Ils ne servent pas la même chose — et l'automatisation ne remplace jamais un test exploratoire."
    },
    {
      id: "q-donnees", theme: "recette",
      q: "Comment prépares-tu tes jeux de données ?",
      short: "« Je pars des règles métier : chaque jeu de données doit représenter un cas de gestion réel — un plafond, un arrondi, un cas limite — pas un compte de test générique. »",
      points: [
        "<b>Identifier les cas</b> à partir des critères d'acceptation et des techniques ISTQB : valeurs limites, partitions d'équivalence, tables de décision.",
        "<b>Construire</b> : un jeu par cas (par exemple : comptes vierges, au plafond, à 10 € de la limite, au-delà de la limite ; devises différentes ; dates de valeur).",
        "<b>Référencer</b> : un tableau (ou un fichier dans Xray / Squash) qui associe chaque cas de test à ses données et à leur état attendu, pour rejouer à l'identique.",
        "<b>Ne pas dépendre des données de production</b> : anonymisation systématique ; en environnement bancaire, on n'utilise jamais de données client réelles.",
        "<b>Créer et réinitialiser</b> : je prévois comment remettre l'environnement dans l'état du départ (création via l'API, script de remise à zéro) pour que les campagnes soient reproductibles."
      ],
      example: "BRED : jeux de données construits à partir des règles de facturation ; Accor : comptes et moyens de paiement de test par devise et par pays.",
      trap: "Répondre « je prends ce qui existe dans l'environnement ». Le jeu de données se conçoit, il se subit pas."
    },
    {
      id: "q-pv", theme: "recette",
      q: "Que mets-tu dans un procès-verbal de recette ?",
      short: "« Le PV dit ce qui a été testé, ce qui a échoué, ce qui reste ouvert et qui décide : c'est la pièce qui fige le résultat et protège tout le monde. »",
      points: [
        "<b>En-tête</b> : projet, version ou lot livré, environnement testé, période, participants, référence du plan de test / du cahier de recette.",
        "<b>Périmètre</b> : US et fonctionnalités couvertes, ce qui est hors périmètre et pourquoi.",
        "<b>Résultats</b> : nombre et nature des cas exécutés, taux de réussite, couverture par exigence ; les preuves sont en annexe ou rattachées dans l'outil.",
        "<b>Anomalies</b> : liste des anomalies résiduelles, leur criticité, leur statut, et les éventuelles réserves ou points de vigilance.",
        "<b>Décision et réserves</b> : recette prononcée avec ou sans réserve, conditions de mise en production, actions post-recette (qui, quoi, quand).",
        "<b>Signatures</b> : QA, responsable projet / PM, métier ou MOA ; date.",
        "Pour l'épargne, j'ajoute les points de contrôle métier : plafonds, montants minimum, règles de clôture, cohérence des soldes."
      ],
      example: "Bilans de recette et reporting KPI dans mes missions BRED, Accor et Oodrive ; rapprochement avec le Go/NoGo de mise en production.",
      trap: "Un PV qui ne liste que les tests réussis. Un bon PV oublie personne : il expose aussi ce qui n'a pas été testé."
    },
    {
      id: "q-mep", theme: "recette",
      q: "Comment se passait une mise en production, de la préparation au go/no-go ?",
      short: "« Le go/no-go est un point formel, appuyé sur des critères décidés à l'avance — pas sur une impression de fin de sprint. »",
      points: [
        "<b>En amont</b> : version gelée, périmètre de la release, plan de test, environnements alignés sur la préproduction, jeux de données et comptes prêts.",
        "<b>Avant le go</b> : TNR complète (ou ciblée sur les zones touchées), tous les cas critiques exécutés, aucun blocage ouvert, anomalies connues analysées avec leur impact accepté.",
        "<b>La décision</b> : réunion de go/no-go avec le PO/PM, le responsable de production et le QA — chacun présente ses preuves ; le QA donne son avis sur la couverture et les risques résiduels.",
        "<b>La mise en production</b> : ordre de déploiement, vérification post-déploiement (smoke test en production), plan de retour arrière, fenêtre d'intervention.",
        "<b>Après</b> : suivi de la supervision, confirmation aux équipes, PV signé, débriefing (rétrospective) pour le prochain cycle.",
        "Chez Accor je portais le Go/NoGo auprès du product management ; chez BRED je remontais l'avancement au daily jusqu'à la recette."
      ],
      example: "Accor : reporting Go/NoGo auprès du product management avant diffusion ; au-delà, Crashlytics permet de vérifier juste après la mise en ligne qu'aucun crash n'apparaît.",
      trap: "Décrire la MEP comme une affaire de devs. Le QA est celui qui dit « on peut y aller » — ou « pas encore », avec des faits."
    },
    {
      id: "q-istqb", theme: "recette",
      q: "Es-tu certifié ISTQB ? Quelles techniques de test utilises-tu au quotidien ?",
      short: "« J'ai suivi la formation ISTQB Foundation Level en 2015 chez Learning Tree — c'est une attestation de formation, pas la certification. Les techniques, je les utilise tous les jours. »",
      points: [
        "<b>À dire exactement</b> : « formé ISTQB Foundation Level, attestation de formation Learning Tree, 2015 ». Ne jamais dire « certifié ISTQB » : la fiche de poste liste la certification comme un vrai plus, l'honnêteté ici vaut mieux que la petite phrase.",
        "<b>Techniques</b> : partitions d'équivalence (montant valide / invalide / aux bornes), valeurs limites (juste en dessous, pile, juste au-dessus du plafond), tables de décision (règles combinées), transitions d'état (une réservation : créée → confirmée → annulée ; un virement : initié → traité → rejeté).",
        "<b>Tests exploratoires</b> : pour trouver ce que les cas n'ont pas prévu, en séance courte et documentée.",
        "<b>Priorisation par les risques</b> : ce qui est critique et probable passe avant.",
        "En complément : <b>PSPO I</b> (Scrum.org, 2020) — ce qui aide à parler le même langage que le PO."
      ],
      example: "Sur le paiement multi-devises (Accor) : montant exact, arrondi au-delà de la limite, devise sans décimale, taux expiré → une table de décision plutôt qu'une liste de cas pifométrique.",
      trap: "Survendre la certification. Formulation exacte = crédibilité intacte."
    },

    /* ------------------------------------------------ ANOMALIES, API, DONNÉES */
    {
      id: "q-anomalie", theme: "anomalies",
      q: "Avant d'ouvrir une anomalie, comment écartes-tu un problème de données, d'environnement ou de spécification ?",
      short: "« Je reproduis d'abord deux fois. Ensuite je pose trois questions : est-ce que mes données sont bonnes, est-ce que l'environnement est sain, est-ce que la règle attendue est bien écrite ? »",
      points: [
        "<b>Reproduire</b> : même scénario, mêmes données, deux fois ; puis données différentes pour voir si c'est la donnée qui pilote le défaut.",
        "<b>Données</b> : vérifier l'état en base (SQL), le jeu de données, les droits du compte de test, une donnée de test périmée ou incomplète.",
        "<b>Environnement</b> : version déployée, cache, environnement dégradé, connecteurs externes, heure du serveur — et rejouer sur un second environnement si possible.",
        "<b>Spécification</b> : relire la US, les critères d'acceptation, la règle métier, le contrat d'API ; demander au BA / PO quand la règle n'est pas écrite.",
        "<b>Front ou API</b> : lire l'échange réseau (Charles Proxy, Postman) pour savoir si la réponse de l'API est correcte et si c'est l'affichage qui se trompe.",
        "Si c'est un problème d'environnement ou de données : je le signale dans le canal d'équipe et je remets mon jeu de données d'aplomb. Si c'est un manque de spécification : c'est une question, pas une anomalie.",
        "Une fois établi que c'est un vrai défaut : j'ouvre l'anomalie avec les preuves."
      ],
      example: "Accor : l'analyse sous Charles Proxy permettait de trancher entre un bug d'affichage de l'app et une mauvaise réponse de l'API.",
      trap: "Ouvrir une anomalie « au cas où » sans avoir relu la règle. Ça coûte du temps aux devs et ça use ta crédibilité."
    },
    {
      id: "q-anomalie-redac", theme: "anomalies",
      q: "Comment rédiges-tu une anomalie ? Que mets-tu dedans et comment choisis-tu sa criticité ?",
      short: "« Titre actionnable, étapes précises, résultat attendu, résultat obtenu, preuves : un développeur doit pouvoir la reproduire sans me demander un mot de plus. »",
      points: [
        "<b>Titre</b> : sujet + comportement observé + contexte. « Le versement de 100 € sur un Livret A déjà au plafond est accepté au lieu d'être refusé. »",
        "<b>Étapes</b> : préconditions, données (identifiant du compte de test, montant, devise), puis les clics un par un.",
        "<b>Résultat attendu</b> (la règle) vs <b>résultat obtenu</b> (ce que je vois).",
        "<b>Preuves</b> : capture, vidéo, log applicatif, trace réseau ou requête SQL, version de l'app ou du build, appareil et version d'OS.",
        "<b>Criticité</b> : impact métier × fréquence × existence d'un contournement. Bloquante : le parcours est impossible, pas de contournement ; majeure : fonction dégradée avec contournement coûteux ; mineure : gêne sans impact fonctionnel ; cosmétique.",
        "<b>Vie de l'anomalie</b> : anomalies liées ou doublons, lien vers la US, suivi jusqu'au re-test et à la clôture ; si rejetée, je note pourquoi."
      ],
      example: "Accor : anomalies qualifiées avec analyse d'impact dans Jira / Xray, suivies jusqu'au re-test. BRED : suivi des anomalies de la campagne jusqu'à la clôture.",
      trap: "La criticité « au ressenti ». Annonce ton barème : impact, fréquence, contournement. C'est ce que le PO te demandera."
    },
    {
      id: "q-api", theme: "anomalies",
      q: "Comment testes-tu une API avec Postman ou Swagger ? Comment prépares-tu tes jeux de données ?",
      short: "« Je lis le contrat d'abord — Swagger ou documentation — puis je rejoue les requêtes dans Postman : cas passant, cas d'erreur, contrôles des codes HTTP et des champs de la réponse. »",
      points: [
        "<b>Swagger / OpenAPI</b> : je lis les endpoints, méthodes, corps attendus, codes de retour et contraintes (longueurs, formats, champs obligatoires). Si la collection d'appels n'existe pas, je peux la générer depuis le Swagger.",
        "<b>Postman</b> : variables d'environnement (URL de base, jeton), requêtes rangées par dossier, tests d'assertion (code HTTP, champ, type, format) et jeux de données réutilisables.",
        "<b>Cas passants / cas d'erreur</b> : 200 avec un corps valide ; 400 sur champ manquant ou mal formé ; 401 / 403 sans jeton ou mauvais profil ; 404 sur ressource inconnue ; 500 attendu nulle part.",
        "<b>Jeux de données</b> : construits à partir des règles métier, injectés par l'API ou préparés en base ; un jeu par cas de gestion (limite, doublon, montant, devise).",
        "<b>Au-delà de la réponse</b> : si je peux, je recoupe l'effet réel avec la base (SQL) et je vérifie que l'app affiche bien cette réponse.",
        "<b>Honnêteté</b> : Postman — pratiqué (certificat Coursera 2025). Swagger — lecture du contrat. SoapUI — à rafraîchir ; SOAP, je l'ai pratiqué via Postman."
      ],
      example: "Accor : analyse des échanges réseau/API sous Charles Proxy ; BRED : contrôles SQL systématiques en complément de l'API.",
      trap: "Ne citer que l'écran Postman sans parler des cas d'erreur et des codes HTTP. Un QA d'API interroge la réponse, pas seulement le 200."
    },
    {
      id: "q-mocks", theme: "anomalies",
      q: "As-tu déjà utilisé des mocks pour tester un écran ?",
      short: "« Pas avec WireMock. Ce que j'ai utilisé, c'est la simulation au niveau de l'appel : réponse d'API surchargée sous Charles Proxy (Map Local), et jeux de données préparés via Postman. »",
      points: [
        "<b>À quoi sert un mock</b> : tester un écran sans dépendre d'un back encore instable, ou forcer des réponses rares (erreur 500, timeout, réponse vide) pour voir comment l'écran se comporte.",
        "<b>Ce que j'ai pratiqué</b> : la <b>surcharge locale</b> sous Charles Proxy (Map Local) pour imposer une réponse d'API et tester les écrans d'erreur ; les requêtes Postman rejouées hors de l'app.",
        "<b>WireMock / MockServer</b> : je connais le principe (stub d'API déclaré, correspondance par URL et méthode, réponses scénarisées), je ne l'ai pas pratiqué en mission.",
        "Ce que je sais faire tout de suite : collaborer avec le dev qui met en place le mock, dire exactement quelles réponses il faut simuler (200, 400, 500, timeout, corps vide) et vérifier l'écran correspondant.",
        "Les limites : un mock ne remplace pas un environnement de recette complet — il sert à tester les cas difficiles ou à débloquer pendant le développement."
      ],
      example: "Accor : interruption et réponse réseau forcée sous Charles Proxy pour voir la gestion des cas d'erreur dans le tunnel de réservation.",
      trap: "Inventer une expérience WireMock. Dis ce que tu as fait réellement, plus le principe et ta capacité à l'apprendre."
    },
    {
      id: "q-sql", theme: "anomalies",
      q: "Comment utilises-tu SQL dans tes tests ?",
      short: "« SQL, c'est ce qui me permet de vérifier que le front dit vrai : le solde affiché, l'écriture créée ou la reprise de données, je les contrôle dans la base. »",
      points: [
        "<b>Vérifier l'effet d'une action</b> : après un virement ou un versement, contrôler la ligne créée, le montant, le statut, l'horodatage.",
        "<b>Contrôles de reprise de données</b> (BRED) : volumétrie, doublons, intégrité référentielle, agrégats, bonne source via jointure.",
        "<b>Diagnostiquer une anomalie</b> : savoir si la donnée en base est bonne ou pas — et donc où est le bug (front, API, batch).",
        "<b>Requêtes de contrôle</b> : SELECT, jointures, GROUP BY / HAVING, fonctions d'agrégat, sous-requêtes, prédicats de date.",
        "<b>Le cadre</b> : lecture seule en recette, jamais en production ; les requêtes de contrôle sont rattachées au cas de test."
      ],
      example: "BRED : contrôle de la reprise des données de l'ancienne base (COM) vers la nouvelle, sur la bonne source.",
      trap: "Dire « je connais SQL » sans exemple. Un exemple de contrôle de reprise te distinguera immédiatement."
    },
    {
      id: "q-back", theme: "anomalies",
      q: "Jusqu'où vont tes vérifications : front, API, base de données, Kafka ?",
      short: "« Front, API et base SQL : oui, en profondeur, et je recoupe les trois. Kafka : je ne l'ai pas pratiqué en mission, je connais les principes et je sais ce que je vérifierais. »",
      points: [
        "<b>Front</b> : écran, libellés, formats, états, messages d'erreur, comportement mobile et natif.",
        "<b>API</b> : lecture des contrats, requêtes Postman, échanges réseau sous Charles Proxy — réponse, code HTTP, charge utile.",
        "<b>Base de données</b> : SQL, contrôles de reprise, cohérence des données, avant/après.",
        "<b>Logs</b> : côté serveur, côté app (Crashlytics, logs applicatifs) ; ServiceNow pour les incidents chez BRED.",
        "<b>Kafka — le dire simplement</b> : « Je n'ai pas pratiqué Kafka en mission. Ce que je sais : les messages sont produits dans des topics, consommés en asynchrone, et un message peut être rejoué selon la clé et la politique de rétention. Pour vérifier une chaîne qui passe par Kafka, je contrôlerais que le bon message est émis (corps, clé, en-tête), qu'il est consommé une seule fois, et je chercherais s'il y a une console ou un outil de lecture des topics. »",
        "Et si l'équipe utilise Kafka, c'est une compétence qui s'acquiert vite quand on a déjà travaillé les contrats d'API et les données."
      ],
      example: "BRED : SQL sur Oracle et Mainframe ; Accor : Charles Proxy pour descendre de l'écran jusqu'à l'API.",
      trap: "Prétendre connaître Kafka. Dire honnêtement ce qu'on ferait pour le tester vaut mieux qu'un mot vide prononcé avec assurance."
    },

    /* ----------------------------------------------------- IA, ÉQUIPE, MÉTIER */
    {
      id: "q-ia", theme: "ia",
      q: "Comment utilises-tu l'IA dans tes tests et comment vérifies-tu ce qu'elle produit ? As-tu déjà fait évoluer les pratiques ou partagé tes méthodes avec l'équipe ?",
      short: "« L'IA me fait gagner du temps sur la conception et la rédaction — jamais sur le jugement. Tout ce qu'elle produit passe par ma relecture contre la spécification et par un test réel. »",
      points: [
        "<b>Ce que je lui fais faire</b> : brouillon de cas de test à partir des US et critères d'acceptation (passant, limites, erreurs), reformulation en Gherkin, première version de requêtes SQL de contrôle, synthèse de notes de campagne.",
        "<b>Comment je prompte</b> : je lui donne le contexte, la règle métier, le format attendu et je lui demande explicitement les cas passants, les cas limites et les cas d'erreur — puis je compare avec mes techniques ISTQB.",
        "<b>Comment je vérifie</b> : relecture systématique contre la spécification, validation des règles métier par le BA / le métier, exécution réelle sur l'environnement de recette, aucune sortie versée au référentiel sans contrôle.",
        "<b>Ce que je ne lui donne pas</b> : données clients ou de production, secrets, jetons, identifiants — et je vérifie la politique de l'entreprise sur l'outil utilisé.",
        "<b>Partage</b> : j'ai créé mes propres jeux de prompts et je peux les présenter au chapter QA : par exemple une trame « US → cas de test » et une trame « notes de campagne → compte rendu ». <span class='todo'>Précise ce que tu as réellement partagé avec une équipe (réunion, Confluence, démo).</span>",
        "<b>Preuves</b> : certificat « IA générative & Prompt Engineering » (Google / Coursera, 2025) ; usage quotidien de LLM (Claude, GPT, DeepSeek, Ollama, LM Studio en local)."
      ],
      example: "BRED : génération assistée de cas de test et de requêtes de contrôle, relues ligne à ligne avant usage.",
      trap: "Sur-vendre : « l'IA fait mes tests ». Ou dire qu'on l'utilise sans pouvoir expliquer comment on contrôle sa sortie."
    },
    {
      id: "q-ia-test", theme: "ia",
      q: "As-tu déjà testé une fonctionnalité qui utilise l'IA ? Comment testerais-tu une fonctionnalité d'IA chez nous ?",
      short: "« Oui : une brique de détection d'images chez Profil Technology, à une époque où personne ne parlait encore d'IA générative. Et je sais ce qui change tout : on ne teste plus une règle déterministe, on teste un comportement probabiliste. »",
      points: [
        "<b>Mon expérience</b> : chez Profil Technology (2011–2016), recette de la brique de détection d'images de Witigo, fondée sur des approches d'IA précoces — le filtrage reposait sur la classification d'images.",
        "<b>Ce qu'on y teste</b> : la qualité du classement sur un jeu de données étiqueté — taux de bonne détection, <b>faux positifs</b> (image saine bloquée) et <b>faux négatifs</b> (image interdite acceptée), la robustesse aux cas limites (image floue, autre langue, autre catégorie), et la stabilité dans le temps.",
        "<b>Ce qui change avec l'IA générative</b> : une même entrée peut donner deux sorties différentes. On teste donc des <b>propriétés</b> et des <b>plages</b> : le format de sortie, le respect des contraintes, l'absence de contenu interdit, la cohérence, et un échantillon de qualité évalué avec une grille.",
        "<b>Pour une fonctionnalité d'épargne</b> (un assistant, une aide à la décision) : je définirais un jeu de questions / situations de référence, des critères d'acceptation mesurables, et je vérifierais aussi la sécurité (pas de données d'un autre client), la traçabilité des sources et la mention « réponse générée ».",
        "<b>Rappel</b> : sur une fonctionnalité IA en banque, la validation humaine et la conformité (RGPD, explicabilité) font partie des critères de recette."
      ],
      example: "Profil Technology : recette de la brique de détection d'images de Witigo (approches d'IA précoces).",
      trap: "Répondre « je ne sais pas, je n'ai jamais testé d'IA » alors que ton expérience Profil Technology est un vrai atout."
    },
    {
      id: "q-equipe", theme: "ia",
      q: "Comment était composée ton équipe ? Testais-tu le web, le mobile et le back ? Sur quelle fonctionnalité majeure as-tu travaillé ?",
      short: "« Chez Accor, une squad produit complète, autour du parcours de réservation. Je testais les applis iOS et Android. Et par les échanges API, je descendais jusqu'au back. Ma fonctionnalité de prédilection : la réservation, et son paiement multi-devises. »",
      points: [
        "<b>Accor</b> : squad « parcours de réservation » — PO, développeurs iOS, Android et backend, QA, Scrum Master ; moi comme Mobile QA Lead. Product management côté client. <span class='todo'>complète avec les effectifs exacts dont tu te souviens.</span>",
        "<b>BRED</b> : équipe projet autour de la facturation électronique — comptabilité (métier), DSI (propriétaire des données), Business Analysts, développeurs, QA — en Agile / Scrum.",
        "<b>Oodrive</b> : 3 produits, une pratique QA structurée par mes soins, avec un prestataire d'automatisation (Ranorex).",
        "<b>Web, mobile, back</b> : oui pour les trois — mobile iOS/Android chez Accor, web et desktop multi-OS chez Oodrive, back et données chez BRED (SQL, Mainframe).",
        "<b>Fonctionnalité majeure</b> : le parcours de réservation de bout en bout, du choix de l'hôtel au paiement multi-devises et à la confirmation."
      ],
      example: "Accor : parcours E2E réservation, 100+ pays, multi-devises, notifications push, TestFlight, BrowserStack.",
      trap: "Répondre par la liste des outils sans nommer la fonctionnalité et ta contribution personnelle."
    },
    {
      id: "q-industrie", theme: "ia",
      q: "Comment contribues-tu à l'amélioration des pratiques de test et à la communauté QA ?",
      short: "« Concrètement : j'ai déjà structuré une pratique QA de zéro chez Oodrive, et je peux contribuer à votre patrimoine de tests et au chapter QA — notamment sur l'IA. »",
      points: [
        "<b>Oodrive</b> : mise en place des modèles de plans de test, des critères d'entrée et de sortie, d'un workflow de gestion des anomalies sous Jira / Zephyr — pour trois produits.",
        "<b>Profil Technology</b> : mise en place des plateformes de test (VMware / VirtualBox, images système, tablettes Android et iOS) et automatisation des tâches répétitives (AutoIT).",
        "<b>Accor</b> : montée en puissance des campagnes de non-régression et du reporting Go/NoGo.",
        "<b>Ce que je peux apporter ici</b> : des modèles de cas de test et de PV de recette réutilisables, une trame de 3 Amigos, un usage raisonné de l'IA (prompts partagés, revue systématique) et une animation simple : un retour d'expérience par trimestre au chapter.",
        "Mise en forme des pratiques : c'est un plaisir pour moi — le patrimoine documentaire se vit, il ne s'écrit pas une fois pour toutes."
      ],
      example: "Oodrive : structuration QA des trois produits ; Profil Technology : plateformes de test et AutoIT.",
      trap: "Rester vague (« j'aime partager »). Cite une action précise et propose-la pour le chapter QA."
    },
    {
      id: "q-initiatives", theme: "ia",
      q: "Donne-moi un exemple où tu as pris une initiative ou où tu as dû t'organiser sous contrainte.",
      short: "« À chaque fois que j'ai vu un manque qui coûtait du temps à l'équipe, j'ai construit la solution — un modèle, une plateforme, une automatisation. »",
      points: [
        "<b>Oodrive</b> : la pratique QA n'était pas formalisée — j'ai posé les modèles, les critères d'entrée et de sortie et le workflow des anomalies.",
        "<b>Profil Technology</b> : les plateformes de test n'existaient pas — j'ai monté une ferme de VMs et des images système, et j'ai automatisé les tâches répétitives.",
        "<b>Accor</b> : le rôle de Mobile QA Lead impliquait de prioriser les campagnes sur plusieurs pays et plusieurs appareils, avec des sprints courts.",
        "<b>Sous contrainte</b> : quand le temps manque, je priorise par risque et par impact utilisateur, et je dis explicitement ce qui ne sera pas testé — c'est écrit dans le PV.",
        "<b>Mon autonomie</b> : je sais arriver dans une squad dont je ne connais ni le produit, ni l'outillage, et être opérationnel sur les cas de test en quelques jours — c'est ce que j'ai fait à chaque mission."
      ],
      example: "Oodrive : trois produits, structuration QA de zéro. Profil Technology : plateformes de test et AutoIT.",
      trap: "Un exemple « en général ». Choisis un fait précis, avec le problème que ça a résolu."
    },
    {
      id: "q-desaccord", theme: "ia",
      q: "Comment réagis-tu quand un développeur refuse de corriger une anomalie ou quand le PO veut livrer malgré un défaut ouvert ?",
      short: "« Je sors du rapport de force : je pose le fait, l'impact et les options. La décision revient au PO, mais elle doit être prise en connaissance de cause — et écrite. »",
      points: [
        "<b>D'abord vérifier mon constat</b> : la règle existe-t-elle ? La spécification est-elle claire ? Suis-je reproductible ? Un développeur qui refuse a parfois raison sur la règle.",
        "<b>Puis mettre à plat</b> : les faits (étapes, preuves), l'impact métier et le risque, les options (corriger, corriger plus tard avec un contournement, ne pas corriger).",
        "<b>Décider ensemble</b> : le PO est l'arbitre du « quoi », le risque résiduel est <b>documenté</b> dans le PV ou l'anomalie.",
        "<b>Dans l'équipe</b> : je reste factuel et je ne personnalise jamais — un désaccord de criticité est un désaccord sur le risque, pas sur la personne.",
        "<b>Le go/no-go</b> : si un défaut critique reste ouvert, je le dis en réunion avec les faits, une fois, clairement."
      ],
      example: "Accor : anomalies qualifiées avec analyse d'impact dans Jira / Xray, puis arbitrage produit documenté.",
      trap: "Répondre « je m'énerve » ou « je laisse tomber ». La bonne réponse est : faits, impact, options, décision écrite."
    },
    {
      id: "q-epargne", theme: "ia",
      q: "Que connais-tu des produits d'épargne : Livret A, LDDS, plafonds, versements ? Comment abordes-tu le métier bancaire ? Utilises-tu une banque en ligne ou BforBank ?",
      short: "« Je connais les règles de l'épargne réglementée par cœur. Livret A : plafond 22 950 €. LDDS : 12 000 €. LEP : 10 000 €. Les taux sont fixés par l'État : 1,7 % pour le Livret A et le LDDS depuis août 2026, 2,5 % pour le LEP. Et j'aborde la banque par ses règles : contrôle, traçabilité, conformité. »",
      points: [
        "<b>Livret A</b> : 22 950 € de versements hors intérêts capitalisés, un seul par personne (contrôle de l'administration fiscale à l'ouverture), exonéré d'impôt et de prélèvements sociaux, versements et retraits libres (chez BforBank : minimum 10 € par opération, solde minimum 10 €, virements uniquement).",
        "<b>LDDS</b> : même fonctionnement, plafond 12 000 €, financement de la transition écologique et des PME.",
        "<b>LEP</b> : plafond 10 000 €, taux 2,5 %, réservé aux foyers sous condition de revenu (RFR ≤ 23 028 € pour une part en 2026), un par personne.",
        "<b>Chez BforBank</b> : Livret A, LDDS, le Livret Bfor+ (compte sur livret, offre à 3,5 % brut pendant 12 mois jusqu'au 3 décembre 2026), l'assurance-vie BforLife, le PEA, le PEA-PME et le compte-titres ordinaire.",
        "<b>Le métier bancaire, je l'aborde par la règle</b> : plafonds, dates de valeur, arrondis, contrôle d'unicité, conformité — et je sais qu'un défaut d'épargne se prouve par la donnée autant que par l'écran.",
        "<b>Ma banque</b> : <span class='todo'>réponse personnelle à préparer en 10 secondes — si tu n'es pas client BforBank, dis simplement ce que tu as observé du parcours en ligne.</span>"
      ],
      example: "BRED : banque, facturation électronique, conformité réglementaire, TVA, SQL Oracle et Mainframe.",
      trap: "Réciter des chiffres faux ou périmés. Retiens les ordres de grandeur et vérifie la veille au soir sur le site de BforBank."
    },
    {
      id: "q-epargne-parcours", theme: "ia",
      q: "Comment testerais-tu un parcours d'épargne chez BforBank — par exemple la souscription ou le versement sur un Livret A ?",
      short: "« Je testerais le chemin nominal, puis toutes les règles de gestion qui le bordent : plafond, montant minimum, unicité du livret, délai, clôture. Et je vérifierais chaque étape côté front, côté API et en base. »",
      points: [
        "<b>Parcours nominal</b> : souscription en tant que client existant → écran d'information → saisie → validation (authentification forte) → confirmation → le livret apparaît dans le patrimoine avec un solde de 10 € (ou 0 selon la règle).",
        "<b>Règles de gestion à challenger</b> : plafond de 22 950 € atteint ou dépassé (refus, message, solde inchangé) ; montant &lt; 10 € ; solde final &lt; 10 € ; tentative d'un second Livret A ; Livret A déjà ouvert dans une autre banque (contrôle fiscal) ; compte joint ; virement depuis un compte qui n'est pas au même titulaire ; devise ou IBAN invalide.",
        "<b>Dates et calculs</b> : intérêts par quinzaine (un versement du 1er au 15 produit des intérêts le 16 ; après le 16, le 1er du mois suivant), arrondis, date de valeur, clôture en cours de quinzaine.",
        "<b>États et reprises</b> : erreur réseau au milieu d'un versement, double clic (idempotence : un seul débit), app mise en arrière-plan puis reprise, session expirée, retour arrière.",
        "<b>Vérifications croisées</b> : l'écran, la réponse API (Postman / Charles en mobile), la ligne créée en base (SQL), le push de confirmation, et l'historique des opérations.",
        "<b>Cas limites</b> : plafond exactement atteint, versement amenant pile au plafond, retrait complet autorisé, clôture avec solde non nul."
      ],
      example: "C'est exactement la démarche que j'ai appliquée aux parcours de paiement Accor et aux reprises de données BRED.",
      trap: "Ne tester que le cas passant « je clique et ça marche ». L'entretien porte sur les règles de gestion : c'est là que se trouve la valeur."
    },
    {
      id: "q-motivation", theme: "ia",
      q: "Pourquoi BforBank ? Pourquoi ce poste de QA Agile Front Épargne ?",
      short: "« Trois choses. Le métier de l'épargne : des règles concrètes, vérifiables. Une squad produit : le QA y porte les E2E et participe aux 3 Amigos. Et le chantier de l'IA : c'est exactement ce que je fais depuis trois ans. »",
      points: [
        "<b>Le produit</b> : l'épargne est un métier de règles — plafonds, versements, clôture, dates de valeur — c'est ce que j'aime tester car cela se démontre par des faits.",
        "<b>La banque</b> : BforBank, banque en ligne du groupe Crédit Agricole créée en 2009, et vous êtes en pleine évolution de votre positionnement et de vos parcours : il y a un chantier à accompagner.",
        "<b>La squad</b> : le poste demande de participer aux 3 Amigos, de challenger le PM, de rédiger les E2E et les PV de recette : c'est la définition même de mon poste chez Accor et BRED.",
        "<b>La méthode</b> : la fiche de poste mentionne deux fois l'IA et la contribution à la communauté : c'est une attente à laquelle je peux répondre tout de suite.",
        "<b>La stabilité</b> : mission en régie, longue durée privilégiée — je privilégie les missions longues chez le même client (4 missions de 2 à 6 ans)."
      ],
      example: "BRED : trois ans en banque ; Accor : trois ans et demi en mobile — des missions longues, c'est mon mode de fonctionnement.",
      trap: "Répondre « parce que c'est une banque en ligne qui recrute ». Cite un fait précis sur BforBank, le produit ou la squad."
    },
    {
      id: "q-30jours", theme: "ia",
      q: "Qu'est-ce que tu ferais dans tes 30 premiers jours ?",
      short: "« D'abord comprendre le produit et les règles, puis prendre en main l'outillage, et être autonome sur les cas de test et les campagnes dès les premières semaines. »",
      points: [
        "<b>Semaine 1</b> : accès et environnements, lecture des parcours d'épargne, des règles de gestion, du référentiel de tests existant, des derniers PV ; rencontrer le PO, le BA, les devs, le QA référent.",
        "<b>Semaine 2</b> : prise en main de Squash (projets, cas, campagnes) et des outils de la squad ; rejouer une campagne existante pour comprendre le niveau d'exigence.",
        "<b>Semaines 3–4</b> : participer aux 3 Amigos et au refinement ; concevoir mes premiers cas de test et les rattacher aux US ; exécuter et remonter mes premières anomalies ; proposer un premier chantier sur le référentiel de non-régression ou sur l'IA.",
        "<b>Fin du premier mois</b> : un point clair sur ce que je possède en autonomie et sur ce qui reste à apprendre, avec un plan.",
        "Je ne promets pas d'être expert de votre système en 30 jours ; je promets d'être utile dès les premiers sprints."
      ],
      example: "À chacune de mes missions, la première semaine a servi à lire le métier avant de toucher aux outils.",
      trap: "Décrire un plan de 30 jours générique. Parle du référentiel de tests, des règles de gestion d'épargne et de Squash."
    },
    {
      id: "q-apprentissage", theme: "ia",
      q: "Comment t'y prends-tu pour apprendre un outil ou un domaine que tu ne connais pas ? Comment as-tu appris le mobile natif ?",
      short: "« Trois temps. D'abord le vocabulaire. Puis une démonstration. Puis je rejoue un cas réel, de bout en bout. C'est comme ça que j'ai appris le mobile : TestFlight, BrowserStack, Crashlytics, Charles Proxy. »",
      points: [
        "<b>Méthode</b> : lire la documentation du vocabulaire (10 minutes), observer une démonstration d'une personne qui maîtrise, refaire un cas simple soi-même, puis relire la documentation en situation.",
        "<b>Apprendre en faisant</b> : je ne me considère formé à un outil que quand j'ai créé un cas de test, exécuté une campagne et ouvert une anomalie avec.",
        "<b>Preuve</b> : la certification « Tests d'API avec Postman » (Coursera, 2025) et, sur le mobile, trois ans de campagnes réelles chez Accor.",
        "<b>Pour Squash</b> : la logique est déjà connue (Xray, Zephyr, TestRail) ; il me restera le vocabulaire et les écrans — quelques jours au plus.",
        "<b>Curiosité</b> : je fais aussi de l'automatisation et du développement en side-project (Playwright, Vitest, Python), ce qui m'aide à comprendre les devs."
      ],
      example: "Mobile appris en pratique chez Accor : TestFlight, BrowserStack, Crashlytics, Charles Proxy, Appium.",
      trap: "Dire « je m'adapte facilement » sans exemple. Raconte comment tu as appris un outil réellement."
    }
  ],

  /* ---------------------------------------------------------------------
     Questions à poser au recruteur / à la squad
     --------------------------------------------------------------------- */
  ask: [
    {
      group: "La squad et l'organisation",
      items: [
        { q: "Comment est composée la squad Front Épargne : PO, BA, développeurs, QA, Scrum Master — et combien de QA ?", why: "Une squad avec un QA par squad ne se pilote pas comme une tribu avec un « chapter » transverse." },
        { q: "Comment se déroulent les 3 Amigos : fréquence, participants, durée, format ?", why: "Tu sauras si le « shift-left » est réel ou théorique." },
        { q: "Qui est décideur sur les critères d'acceptation et la définition de « terminé » (DoD) ?", why: "Le rôle du QA en dépend directement." }
      ]
    },
    {
      group: "Le produit et la roadmap",
      items: [
        { q: "Quels produits et parcours d'épargne sont dans le périmètre : Livret A, LDDS, Livret Bfor+, assurance-vie, PEA ?", why: "Le vocabulaire de l'entretien se choisit en fonction de la réponse." },
        { q: "Quelles sont les priorités des six à douze prochains mois — refonte, nouveaux parcours, conformité, migration ?", why: "Tu peux te projeter et montrer que tu as compris le contexte." },
        { q: "Quelle est la part de contours front / back dans la squad : les souscriptions et versements sont-ils entièrement chez vous ?", why: "Délimite l'étendue de la recette et les dépendances." }
      ]
    },
    {
      group: "Les tests et l'outillage",
      items: [
        { q: "Quelle est la part de tests manuels et automatisés, et qui porte l'automatisation : la squad ou une équipe dédiée ?", why: "Tu sauras si on attend de toi que tu automatises ou que tu pilotes." },
        { q: "Avec quel outil automatisez-vous, et quel est l'objectif de couverture ?", why: "Réponse utile pour dire ce que tu connais (Playwright, Appium, Ranorex)." },
        { q: "Testez-vous sur appareils physiques, sur BrowserStack ou les deux ? Quelles versions d'iOS et d'Android sont supportées ?", why: "Tu montres que le mobile compterait dans le périmètre." },
        { q: "Les API sont-elles documentées sous Swagger / OpenAPI ? Y a-t-il des mocks pour les développements front ?", why: "Tu places le vocabulaire API au bon niveau." },
        { q: "Que vous manque-t-il le plus aujourd'hui sur le référentiel de non-régression ?", why: "Tu ouvres la porte à une contribution concrète dès l'arrivée." }
      ]
    },
    {
      group: "Coordination et communauté",
      items: [
        { q: "Comment se fait la coordination avec les QA des squads back ?", why: "Tu montres que tu penses au-delà de ton front." },
        { q: "Quel est le rôle du Test Engineering : outillage, méthode, communauté ?", why: "La fiche mentionne l'équipe Test Engineering — fais-le exister dans la discussion." },
        { q: "Comment fonctionne le chapter QA : rythme, sujets, partage de pratiques ?", why: "Tu peux proposer ton retour d'expérience IA." }
      ]
    },
    {
      group: "Le cadre de la mission",
      items: [
        { q: "Quel est le déroulé de la mise en production : fréquence, go/no-go, qui signe le PV de recette ?", why: "Tu montres que tu connais la mécanique et que tu penses aux preuves." },
        { q: "Quand souhaitez-vous un démarrage, et quelles sont les prochaines étapes de votre côté ?", why: "Question de conclusion, toujours en dernier." }
      ]
    }
  ]
});
