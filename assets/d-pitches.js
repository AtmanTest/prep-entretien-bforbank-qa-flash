/* =========================================================================
   Données — pitchs prêts à l'oral (ordre conseillé : Accor puis BRED)
   ========================================================================= */
Object.assign(window.PREP, {
  pitches: [
    {
      id: "intro",
      tab: "Présentation 1 min",
      dur: "60 s",
      title: "Introduction — le parcours en trois époques",
      when: "Étape 4 · juste après le tour de table et les questions sur le projet",
      blocks: [
        {
          label: "Introduction 20 secondes (format court, si l’entretien est court ou si on te coupe)",
          type: "say",
          text: "« Je suis Thasin Jahangir, ingénieur QA. Quinze ans de test logiciel : dix ans chez un éditeur de logiciels, trois ans et demi de lead QA mobile chez Accor, trois ans de banque à la BRED. Retenez : je teste le web, le mobile et l’API. Et les règles de gestion, c’est mon métier. »"
        },
        {
          label: "À dire",
          type: "say",
          text: "« Mon parcours tient en trois époques. Première époque : l'éditeur. De 2007 à 2016, chez Profil Technology, près de dix ans. Je teste Witigo, le contrôle parental, sur Windows, macOS et Android. Plans de test, non-régression, support niveau 3. Deuxième époque : la structuration. De 2016 à 2019. Vinci sur SAP BPC, Visiodent dans la santé, puis Oodrive, le cloud souverain. Là, je structure la QA de trois produits. Troisième époque : la banque et le mobile. En 2019, Accor, lead QA mobile : trois ans et demi sur les applis de réservation iOS et Android, dans plus de cent pays. D'avril 2023 à mai 2026, BRED Banque Populaire : la recette d'un outil de facturation électronique. Cas de test sous Xray, contrôles SQL Oracle, en équipe agile. Retenez trois mots : web, mobile, API. Je commence par la mission la plus proche de votre besoin : Accor, le mobile ; puis BRED, la banque. »"
        },
        {
          label: "Points de passage (si tu perds le fil)",
          type: "list",
          items: [
            "<b>2007–2016 · Profil Technology</b> — éditeur, Witigo (contrôle parental), Windows / macOS / Android, tests fonctionnels + TNR, support N3.",
            "<b>2016–2019 · Vinci, Visiodent, Oodrive</b> — SAP BPC, santé, cloud souverain ; structuration QA de 3 produits.",
            "<b>2019–2022 · Accor</b> — Mobile QA Lead, parcours de réservation, 100+ pays, iOS/Android.",
            "<b>2023–2026 · BRED Banque Populaire</b> — recette IT facturation électronique, Xray, SQL Oracle, IA.",
            "<b>Depuis juin 2026</b> — freelance SASU ATMAN, disponible immédiatement, missions longues privilégiées."
          ]
        }
      ]
    },
    {
      id: "accor",
      tab: "Accor · 5 min",
      dur: "5 min",
      title: "Accor — Mobile QA Lead, parcours de réservation iOS & Android",
      when: "Étape 4 · en premier, car c'est le plus proche du poste (mobile + API + E2E)",
      blocks: [
        {
          label: "Accroche à dire (30 s, le socle à connaître)",
          type: "say",
          text: "« Accor : les applis de réservation iOS et Android, dans plus de cent pays. J'en étais le lead QA mobile, trois ans et demi. Je concevais les cas de bout en bout. Je testais sur appareils réels et BrowserStack. J'analysais le réseau sous Charles Proxy. Et je portais le Go/NoGo. Mon territoire de prédilection : le paiement multi-devises. »"
        },
        {
          label: "1 · Contexte et équipe",
          type: "list",
          items: [
            "Premier groupe hôtelier européen ; applications iOS et Android déployées dans <b>plus de 100 pays</b>.",
            "Squad « parcours de réservation » : <b>PO</b>, développeurs iOS / Android et backend, <b>QA</b>, <b>Scrum Master</b> <span class='todo'>complète avec les effectifs réels : combien de devs, combien de QA, qui faisait les BA ?</span>",
            "Rôle : <b>Mobile QA Lead</b> — je concevais les cas de test, je menais les campagnes fonctionnelles, TNR et compatibilité, je suivais les anomalies jusqu'au re-test et je portais le Go/NoGo auprès du product management.",
            "Sept. 2019 – déc. 2022 : <b>3 ans 4 mois</b>."
          ]
        },
        {
          label: "2 · Le process, dans l'ordre",
          type: "list",
          items: [
            "<b>Analyse</b> : lecture des US avec le PO, critères d'acceptation, questions de testabilité dès la conception.",
            "<b>Conception</b> : cas de test du parcours E2E critique — connexion, recherche d'hôtel, disponibilités, chambre / tarif / options, devises, paiement, confirmation ; formalisation <b>Gherkin</b> des scénarios.",
            "<b>Jeux de données</b> : hôtels, tarifs, devises, moyens de paiement, comptes de test par pays.",
            "<b>Exécution</b> : fonctionnel + non-régression + compatibilité sur <b>appareils réels et BrowserStack</b>.",
            "<b>Anomalies</b> : analyse des échanges réseau sous <b>Charles Proxy</b>, qualification dans Jira / Xray avec criticité, impact, étapes, logs et captures, suivi jusqu'au re-test.",
            "<b>Reporting</b> : Go/NoGo auprès du product management.",
            "<b>Cérémonies</b> : daily, refinement, sprint planning, démo, rétrospective ; 3 Amigos sur les US à fort enjeu."
          ]
        },
        {
          label: "3 · Outils, reliés à la fiche de poste",
          type: "list",
          items: [
            "<b>Jira + Xray</b> — traçabilité US ↔ cas de test ↔ anomalies (l'équivalent de Squash ici).",
            "<b>BrowserStack + appareils réels</b> — couverture OS et constructeurs.",
            "<b>TestFlight</b> — builds iOS avant diffusion.",
            "<b>Charles Proxy</b> — lecture des échanges réseau et API, vérification des payloads.",
            "<b>Crashlytics</b> — suivi des crashs, vérification après correction.",
            "<b>Appium</b> — cas de test automatisés en appui des ingénieurs d'automatisation.",
            "<b>Gherkin</b> — scénarios d'acceptation lisibles par le PO et les devs."
          ]
        },
        {
          label: "4 · Fonctionnalité que je connais à fond : le paiement multi-devises",
          type: "list",
          items: [
            "<b>Ce que je vérifie à l'écran</b> : devise de l'hôtel vs devise de paiement, taux de change affiché et sa date, montant converti, arrondi (2 décimales ; devise sans décimale comme le yen), format des nombres selon la locale (« 1 234,56 € » vs « 1,234.56 $ »), libellé et conditions du taux.",
            "<b>Cas passants</b> : hôtel en France payé en euros ; hôtel à l'étranger payé dans la devise locale ; hôtel à l'étranger payé dans une autre devise ; carte internationale ; changement de devise dans le tunnel de réservation avant paiement.",
            "<b>Cas d'erreur</b> : taux expiré entre l'affichage et le paiement, devise non supportée, carte refusée, échec 3DS, timeout, perte de réseau en plein paiement, double clic sur « Payer » (contrôle de l'idempotence : une seule réservation, un seul débit), retour arrière puis reprise.",
            "<b>Spécifique mobile</b> : notification push de confirmation (app au premier plan, en arrière-plan, fermée), lien profond vers la réservation, mise en arrière-plan puis reprise pendant le paiement, fermeture forcée de l'app, changement de réseau Wi-Fi → 4G en pleine opération.",
            "<b>Vérifications réseau</b> : sous Charles Proxy, je lis la requête et la réponse — code HTTP, montant et devise envoyés, clé d'idempotence, aucune donnée sensible en clair — puis je recoupe avec Crashlytics (zéro crash) et les logs.",
            "<b>Devices</b> : iPhone et Android réels pour les fonctions physiques (Push, biométrie, réseau), BrowserStack pour la couverture des versions d'OS ; builds via TestFlight."
          ]
        },
        {
          label: "5 · Une réussite sur le projet",
          type: "say",
          text: "« <span class='todo'>Raconte UNE réussite à toi en 3 phrases : le problème, ce que tu as fait, le résultat.</span> »"
        },
        {
          label: "Angle conseillé pour la réussite",
          type: "list",
          items: [
            "Un défaut détecté avant la mise en production sur un parcours de paiement ou une devise, et son impact évité <span class='todo'>— chiffre : combien de réservations / clients concernés selon toi, combien de bugs ou de scénarios.</span>",
            "Un scénario E2E ou un jeu de données qui a servi de référence à l'équipe <span class='todo'>— combien de scénarios Gherkin, combien de campagnes menées.</span>",
            "Un Go/NoGo défendu avec des preuves <span class='todo'>— un exemple où tu as dit non à temps et ce qui s'est passé.</span>"
          ]
        }
      ],
      relances: [
        "« Comment testes-tu une app native : émulateurs, appareils physiques ou BrowserStack ? » → voir q-mobile-devices",
        "« Comment testes-tu l'installation, les mises à jour, les notifications push, les connexions dégradées ? » → voir q-mobile-push",
        "« Jusqu'où vas-tu : front, API, base ? » → Charles Proxy, Postman, SQL ; pas de Kafka pratiqué",
        "« Raconte-moi un cas où tu as challengé le PO » → voir q-challenge"
      ]
    },
    {
      id: "bred",
      tab: "BRED · 5 min",
      dur: "5 min",
      title: "BRED Banque Populaire — recette IT facturation électronique, SQL, IA",
      when: "Étape 4 · en deuxième, pour la banque, le back et l'IA",
      blocks: [
        {
          label: "Accroche à dire (30 s, le socle à connaître)",
          type: "say",
          text: "« BRED : le projet de facturation électronique, B2B et B2C. J'y ai fait trois ans de recette IT. Cas de test et cahiers de recette sous Xray. Contrôles SQL Oracle sur les reprises de données : volumétrie, agrégats, bonne source. Et l'IA en assistante : brouillon de cas, Gherkin, requêtes de contrôle — toujours vérifiés contre la spécification. »"
        },
        {
          label: "1 · Contexte et équipe",
          type: "list",
          items: [
            "BRED Banque Populaire ; projet <b>ARGOS</b> : mise en place d'une chaîne décisionnelle pour la <b>facturation électronique</b>, périmètre <b>B2B / B2C</b>, avec transmission des données à l'administration fiscale pour moderniser la collecte et le contrôle de la TVA.",
            "Environnement : <b>Jira, Xray, SQL Oracle, Mainframe, Corcentric, ServiceNow, Confluence</b>, Agile / Scrum.",
            "Équipe : comptabilité (métier), DSI propriétaire des données, Business Analysts, développeurs, QA — collaboration quotidienne en Scrum.",
            "Consultant QA Senior freelance, Paris, <b>avril 2023 – mai 2026 (3 ans)</b>."
          ]
        },
        {
          label: "2 · Ce que je faisais",
          type: "list",
          items: [
            "<b>Recette IT</b> du nouvel outil B2B de facturation électronique : conception des cas de test et des <b>cahiers de recette sous Xray / Jira</b>, à partir des user stories.",
            "<b>Contrôles SQL</b> de la reprise de données : vérifier que les données de l'ancienne base (base COM) sont correctement reprises dans la nouvelle base, <b>sur la bonne source</b>.",
            "<b>Exécution</b> des campagnes fonctionnelles et de non-régression, suivi des anomalies, reporting d'avancement au daily.",
            "Interface avec la comptabilité, la DSI, les BA et les développeurs."
          ]
        },
        {
          label: "3 · Contrôles SQL — ce que je vérifie concrètement",
          type: "list",
          items: [
            "<b>Volumétrie</b> : même nombre d'enregistrements entre la base source et la base cible, par périmètre et par date.",
            "<b>Intégrité</b> : clés uniques, absence de doublons, intégrité référentielle (chaque enregistrement a bien sa référence), valeurs obligatoires non nulles.",
            "<b>Montants et agrégats</b> : sommes des montants TTC / HT / TVA identiques avant et après reprise, contrôle des arrondis.",
            "<b>Bonne source</b> : jointure entre l'ancienne base et la nouvelle pour vérifier que chaque donnée provient de la bonne table, pas d'une table voisine.",
            "<b>Formats</b> : dates, codes motif, longueurs de champs, cohérence des référentiels.",
            "<b>Recette</b> : requêtes rejouées à chaque nouvelle vague de reprise, résultats conservés comme preuves."
          ]
        },
        {
          label: "4 · L'IA dans mon travail — ce qu'elle m'a permis de faire",
          type: "list",
          items: [
            "<b>Usage n°1 — brouillon de cas de test</b> : à partir de l'US et des critères d'acceptation, je demande les cas passants, les cas limites, les cas d'erreur et les jeux de données, puis je relis et je corrige.",
            "<b>Usage n°2 — reformulation Gherkin</b> : passer d'une description métier en texte à des scénarios « Étant donné / Quand / Alors » lisibles par le BA et le PO.",
            "<b>Usage n°3 — requêtes de contrôle</b> : proposer une première version de requêtes SQL de contrôle (volumétrie, doublons, agrégats), que je valide ensuite sur la base réelle.",
            "<b>Usage n°4 — synthèse</b> : transformer mes notes de campagne en compte rendu ou en points d'avancement pour le daily.",
            "<b>Le temps gagné</b> : <span class='todo'>chiffre honnête à toi — par exemple « la conception d'un lot de cas passait de X heures à Y », ou « un quart de temps en moins sur la phase de conception ».</span>",
            "<b>Ce que je ne lui confie jamais</b> : données clients ou données de production, décisions de qualité, vérité métier. Un seul mot de passe, un seul extrait de donnée réelle : non."
          ]
        },
        {
          label: "5 · Comment je vérifie ce que l'IA produit",
          type: "list",
          items: [
            "<b>Je relis chaque cas contre la spécification</b> : l'IA ne connaît pas la règle métier, elle propose du plausible.",
            "<b>Je fais valider par le BA / le métier</b> tout cas qui touche une règle de gestion.",
            "<b>Je vérifie dans l'environnement de recette</b> : un cas se juge à son exécution, pas à sa formulation.",
            "<b>Je croise</b> : ce que le modèle propose est comparé à mes techniques ISTQB (partitions d'équivalence, valeurs limites, tables de décision) — il ne remplace pas la méthode, il la complète.",
            "<b>Je garde la trace</b> : les prompts et les sorties ne sont pas versés dans le référentiel sans relecture.",
            "Et j'utilise déjà l'IA générative au quotidien : certificat « IA générative & Prompt Engineering » (Google / Coursera, 2025), LLM en local chez moi."
          ]
        },
        {
          label: "6 · Une réussite sur le projet",
          type: "say",
          text: "« <span class='todo'>Trois phrases : le problème (une reprise de données douteuse, un lot de factures, une règle de TVA), ce que tu as fait (requête SQL, scénario, alerte), le résultat (données corrigées avant mise en service, anomalie évitée).</span> »"
        }
      ],
      relances: [
        "« Comment utilises-tu l'IA et comment vérifies-tu ce qu'elle produit ? » → voir q-ia",
        "« Jusqu'où vont tes vérifications SQL ? » → voir q-sql",
        "« Que mets-tu dans un PV de recette ? » → voir q-pv",
        "« As-tu déjà testé une fonctionnalité d'IA ? » → Profil Technology, brique de détection d'images (voir q-ia-test)"
      ]
    },
    {
      id: "oodrive",
      tab: "Oodrive · si le temps",
      dur: "2 min",
      title: "Oodrive — structurer la qualité de trois produits cloud souverain",
      when: "Étape 4 · seulement si l’entretien respire ; sinon 30 s dans l’intro",
      blocks: [
        {
          label: "Accroche à dire (20 s)",
          type: "say",
          text: "« Oodrive : le cloud souverain, trois produits critiques. J'y ai structuré la pratique QA. Plans de test, critères d'entrée et de sortie, workflow des anomalies sous Jira et Zephyr, automatisation Ranorex pour la non-régression. »"
        },
        {
          label: "Contexte",
          type: "list",
          items: [
            "Cloud souverain français, <b>3 produits critiques</b> : BoardNox (gouvernance des conseils d'administration), WebSynchro (synchronisation chiffrée), PostFiles (transfert sécurisé de gros fichiers).",
            "Janv. 2017 – avr. 2019 (2 ans 4 mois), Paris. Environnement : Jira, Zephyr, Ranorex, Nutanix, VMware, Confluence, Windows / macOS / Linux, Outlook."
          ]
        },
        {
          label: "Ce que j'y ai fait",
          type: "list",
          items: [
            "<b>Structuré la pratique QA</b> : modèles de plans de test, critères d'entrée et de sortie, workflow de gestion des anomalies dans Jira / Zephyr.",
            "Conception et exécution des cas de test sur les 3 produits : campagnes fonctionnelles et TNR des versions majeures.",
            "<b>Compatibilité</b> : multi-OS Windows / macOS sur ferme de VM Nutanix, cross-browser (Chrome, Firefox, Edge, Safari), multi-versions d'Outlook.",
            "<b>Automatisation</b> de la TNR avec <b>Ranorex</b> pour accélérer les cycles.",
            "Support niveau 3 des comptes clés : diagnostic, reproductibilité, escalade ciblée."
          ]
        }
      ]
    },
    {
      id: "autres",
      tab: "Visiodent · Vinci · Profil",
      dur: "30 s chacun",
      title: "Les missions complémentaires (30 secondes chacune)",
      when: "Étape 4 · en une phrase, ou si on te demande « et avant ? »",
      blocks: [
        {
          label: "Visiodent — éditeur santé (juin–août 2019)",
          type: "list",
          items: [
            "Responsable qualité logiciel sur <b>Veasy</b> : parcours métier et exigences réglementaires, lecture de la <b>Carte Vitale</b> dans les scénarios de test.",
            "Plans de test, matrices de couverture, campagnes fonctionnelles, TNR et compatibilité cross-browser ; management d'une équipe de testeurs et supervision d'un prestataire d'automatisation.",
            "Outils : Jira, Xray, Dynatrace, CloudNetCare."
          ]
        },
        {
          label: "Vinci Construction — SAP BPC (oct. 2016 – janv. 2017)",
          type: "list",
          items: [
            "Recette fonctionnelle d'applications de consolidation financière : conformité, intégrité et cohérence des données des états financiers.",
            "Redmine, TestRail, SAP BPC, SAP HANA."
          ]
        },
        {
          label: "Profil Technology — Witigo (janv. 2007 – oct. 2016, 9 ans 10 mois)",
          type: "list",
          items: [
            "Division R&D : <b>Witigo</b>, contrôle parental développé de zéro sur Windows, macOS et Android — filtrage par catégories et par langue, listes blanche / noire, plages horaires, mots-clés, contrôle des applications.",
            "Recette d'une <b>brique de détection d'images</b> reposant sur des approches d'<b>IA précoces</b> (2011–2016) : le meilleur exemple pour parler de test d'un composant IA.",
            "Mise en place des plateformes de test (VMware / VirtualBox, images système, tablettes Android et iOS), automatisation de tâches répétitives avec AutoIT, support N1 à N3 en français, anglais et espagnol.",
            "Outils : TestLink, Excel, Flyspray, BugProfiler, AutoIT."
          ]
        }
      ]
    },
    {
      id: "conclusion",
      tab: "Conclusion",
      dur: "45 s",
      title: "Conclusion — ton intérêt, en trois points",
      when: "Étape 6 · après la dernière réponse",
      blocks: [
        {
          label: "À dire",
          type: "say",
          text: "« Cette mission m'intéresse pour trois raisons. Un : le métier de l'épargne. Plafonds, versements, intérêts — des règles concrètes, et j'aime les tester parce qu'elles se prouvent. Deux : la squad. Un QA qui participe aux 3 Amigos, qui challenge les US, qui porte le bout-en-bout : c'est ma façon de travailler, depuis Accor et BRED. Trois : la méthode. L'outillage, la communauté, l'IA — je l'ai déjà fait. Je peux le refaire chez vous. Quelles sont les prochaines étapes ? »"
        },
        {
          label: "Tes deux dernières questions",
          type: "list",
          items: [
            "« Quel est aujourd'hui, selon vous, le principal point de douleur de la squad sur la recette ? »",
            "« Comment se passe l'arrivée d'un consultant QA dans la squad — formation sur l'outillage, accès aux environnements, qui est le référent ? »"
          ]
        },
        {
          label: "Si on te parle TJM / disponibilité",
          type: "say",
          text: "« Je suis disponible immédiatement. Le TJM a été discuté en amont avec mon agent ; je peux vous transmettre les conditions précises par mail dès aujourd'hui. »"
        }
      ]
    }
  ]
});
