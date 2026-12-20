/* =========================================================================
   Données — vue d'ensemble, déroulé, mapping fiche de poste → preuves
   ========================================================================= */
window.PREP = window.PREP || {};

Object.assign(window.PREP, {
  meta: {
    company: "BforBank",
    title: "Entretien QA Agile — Front Épargne",
    subtitle: "Fiche de préparation — v2 : mises en situation, examen blanc, répétition espacée",
    candidate: "Thasin Jahangir",
    format: "45–60 min · 2 à 3 interlocuteurs · Paris La Défense ou visio",
    updated: "19 décembre 2026"
  },

  tldr: [
    {
      t: "Une idée, un exemple.",
      d: "Chaque affirmation s'appuie sur un fait vécu : Accor, BRED, Oodrive, Profil Technology. Jamais de généralité sans preuve."
    },
    {
      t: "Tu ne bluffes pas.",
      d: "Squash, Kafka, SoapUI : dis ce que tu n'as pas pratiqué, puis ce qui s'en rapproche et comment tu apprends. Un aveu précis rassure plus qu'une réponse floue."
    },
    {
      t: "Va au-delà du front.",
      d: "SQL Oracle, analyse des échanges API (Charles Proxy, Postman), cohérence front/back, contrats d'interface : c'est ce qui te distingue d'un testeur d'écran."
    },
    {
      t: "Le métier d'abord.",
      d: "Plafonds, versements, clôture, quinzaine d'intérêts : montre que tu comprends l'épargne, pas seulement le bouton « Valider »."
    },
    {
      t: "Le QA est un membre de la squad.",
      d: "3 Amigos, challenge des US, PV de recette, démo, rétrospective : tu es dans l'équipe, pas en bout de chaîne."
    },
    {
      t: "L'IA accélère, elle ne décide pas.",
      d: "Tu montres ce qu'elle t'a fait gagner, comment tu contrôles chaque sortie et ce que tu ne lui confies jamais (données clients, vérité métier)."
    }
  ],

  /* ---------------------------------------------------------------------
     Déroulé de l'entretien — 6 étapes
     --------------------------------------------------------------------- */
  steps: [
    {
      n: "01",
      title: "Tour de table",
      dur: "20 s",
      when: "Dès les présentations",
      goal: "Te situer en trois phrases : métier, ancienneté, secteurs. Puis rendre la parole au client.",
      eval: "Clarté, capacité à synthétiser, ce que tu choisis de mettre en avant.",
      say: "« Mon parcours tient en trois époques. Première époque : l'éditeur. De 2007 à 2016, chez Profil Technology, près de dix ans. Je teste Witigo, le contrôle parental, sur Windows, macOS et Android. Plans de test, non-régression, support niveau 3. Deuxième époque : la structuration. De 2016 à 2019. Vinci sur SAP BPC, Visiodent dans la santé, puis Oodrive, le cloud souverain. Là, je structure la QA de trois produits. Troisième époque : la banque et le mobile. En 2019, Accor, lead QA mobile : trois ans et demi sur les applis de réservation iOS et Android, dans plus de cent pays. D'avril 2023 à mai 2026, BRED Banque Populaire : la recette d'un outil de facturation électronique. Cas de test sous Xray, contrôles SQL Oracle, en équipe agile. Retenez trois mots : web, mobile, API. Je commence par la mission la plus proche de votre besoin : Accor, le mobile ; puis BRED, la banque. »",
      tips: [
        "20 secondes maximum : le client a envie de parler de son projet.",
        "Les deux chiffres à retenir : <b>3 ans en banque (BRED)</b> et <b>3 ans et demi en mobile (Accor)</b>.",
        "Ne déroule pas ton CV : tu as 5 minutes prévues pour ça à l'étape 4."
      ]
    },
    {
      n: "02",
      title: "Le client présente le projet",
      dur: "5–10 min",
      when: "Juste après",
      goal: "Écouter, noter, et placer une phrase de lien quand c'est naturel — pas plus.",
      eval: "Écoute active, pertinence des relances, compréhension du contexte (tribe, squad, produits).",
      notes: [
        "Composition de la squad et nombre de QA",
        "Produits et parcours d'épargne concernés (Livret A ? LDDS ? Bfor+ ? assurance-vie ? PEA ?)",
        "Outils cités : Jira, Squash, Swagger, Postman, solution d'automatisation",
        "Rythme : durée des sprints, cérémonies, démo, PV de recette, fréquence des MEP",
        "Mots exacts du client (à réutiliser plus tard) : « c'est un mot que je note »"
      ],
      tips: [
        "Une seule phrase de liaison par point commun, puis on rend la parole : « Tiens, c'est exactement le dispositif qu'on avait chez Accor, je vous en reparlerai si vous voulez. »",
        "Note les noms d'outils : ils te disent <b>lesquels citer ensuite</b> et lesquels tu dois honnêtement écarter.",
        "N'interromps pas. Prends des notes visibles : ça se voit et ça rassure."
      ]
    },
    {
      n: "03",
      title: "Tes questions sur le projet",
      dur: "3–4 min",
      when: "Après la présentation du besoin",
      goal: "Montrer que tu penses déjà squad, risque et méthode. Poser 4 à 6 questions ciblées.",
      eval: "Curiosité professionnelle, profondeur, capacité à poser les bonnes questions plutôt qu'à réciter.",
      askTop: [
        "« Comment est composée la squad Front Épargne aujourd'hui — PO, BA, devs, QA, Scrum Master ? Y a-t-il un QA dédié par squad ? »",
        "« Quels produits et parcours d'épargne sont dans le périmètre : Livret A, LDDS, Livret Bfor+, assurance-vie, PEA ? Et quelles sont les priorités des prochains mois ? »",
        "« Quelle est la part de tests manuels et automatisés, et qui porte l'automatisation : la squad ou une équipe dédiée ? »",
        "« Comment se déroulent concrètement les 3 Amigos : fréquence, participants, format Gherkin ou classique ? »",
        "« Les tests mobiles tournent sur appareils physiques, sur BrowserStack ou les deux ? Comment choisissez-vous les OS et appareils couverts ? »",
        "« Comment se fait la coordination avec les QA des squads back — rituels communs, canal dédié, contrats d'API partagés ? »"
      ],
      tips: [
        "Garde 2 questions pour la fin (étape 6) : tu ne vends pas tout maintenant.",
        "Si le client a déjà répondu à une question, ne la repose pas : enchaîne avec une question plus profonde (« et ce contrôle fiscal du Livret A unique, il est porté par votre back ou par le service ? »)."
      ]
    },
    {
      n: "04",
      title: "Ta présentation",
      dur: "1 min + 5 min + 5 min",
      when: "Cœur de l'entretien",
      goal: "Parcours en 1 minute, puis deux focus choisis : Accor (mobile, API) puis BRED (banque, SQL, IA). Oodrive seulement s'il reste du temps.",
      eval: "Structure, capacité à faire des liens avec le poste, précision technique, honnêteté.",
      blocks: [
        "<b>1 minute</b> : les trois époques du parcours (éditeur 2007–2016, cloud & santé 2016–2019, Accor puis BRED 2019–2026) et les trois types de tests (web, mobile, API).",
        "<b>Accor — 5 minutes</b> : contexte, équipe, process, outils, le parcours de paiement multi-devises en détail, une réussite « à toi ».",
        "<b>BRED — 5 minutes</b> : le projet ARGOS et la facturation électronique, les contrôles SQL de reprise de données, l'usage de l'IA et comment tu vérifies ce qu'elle produit.",
        "<b>Oodrive — 2 minutes si le temps le permet</b> : la structuration de la pratique QA et le multi-OS.",
        "Pour chaque mission, demande : « Est-ce que vous avez des questions avant que je passe à la suivante ? »"
      ],
      tips: [
        "Ordre imposé par la pertinence : <b>Accor d'abord</b> (mobile + API + parcours E2E), <b>BRED ensuite</b> (banque + SQL + IA).",
        "Chronomètre mental : si tu n'as pas fini Accor au bout de 5 minutes, saute la partie « réussite » et garde-la pour les questions.",
        "Raconte en « je » : « je concevais les cas de test », pas « on testait »."
      ]
    },
    {
      n: "05",
      title: "Questions / réponses",
      dur: "15–20 min",
      when: "Échange libre",
      goal: "Répondre court, puis un exemple. C'est ici que se joue la différence avec les autres candidats.",
      eval: "Fiabilité, profondeur, capacité à dire ce que tu ne sais pas, à poser le risque, à challenger.",
      tips: [
        "Réponse en 2 temps : <b>la phrase directe</b> (10–15 s) puis <b>l'exemple vécu</b> (30–45 s).",
        "Une idée par réponse. Si tu dépasses 2 minutes, tu perds ton interlocuteur.",
        "Question incomprise : « Vous voulez dire sur le volet jeu de données ou sur le scénario lui-même ? »",
        "Outil non pratiqué : « Je ne l'ai pas utilisé. Ce que je connais, c'est Xray et Zephyr, qui reposent sur la même logique : exigence → cas de test → campagne → exécution → anomalie. »",
        "Quand on te demande « et si c'était chez nous ? », réponds avec les règles du métier : plafond, versement minimum, clôture, quinzaine d'intérêts."
      ]
    },
    {
      n: "06",
      title: "Conclusion et questions finales",
      dur: "1–2 min",
      when: "Fin de l'entretien",
      goal: "Redire ton intérêt avec leurs mots, poser tes deux dernières questions, parler des prochaines étapes.",
      eval: "Motivation réelle, projection dans la mission, qualité du dernier échange.",
      say: "« Cette mission m'intéresse pour trois raisons. Un : le métier de l'épargne. Plafonds, versements, intérêts — des règles concrètes, et j'aime les tester parce qu'elles se prouvent. Deux : la squad. Un QA qui participe aux 3 Amigos, qui challenge les US, qui porte le bout-en-bout : c'est ma façon de travailler, depuis Accor et BRED. Trois : la méthode. L'outillage, la communauté, l'IA — je l'ai déjà fait. Je peux le refaire chez vous. Quelles sont les prochaines étapes ? »",
      tips: [
        "Glisse une dernière preuve d'écoute : reprends le nom d'un outil ou d'un produit cité par le client.",
        "Deux questions te restent : « Quel est aujourd'hui votre principal point de douleur sur la recette ? » et « Comment se passe l'arrivée d'un consultant dans la squad ? »",
        "Ne parle pas de TJM en dernier : si le sujet vient, rappelle que le tarif est déjà négocié en amont avec ton agent et que tu es disponible immédiatement.",
        "Remercie, et propose de laisser tes références ou un exemple de cahier de recette anonymisé si besoin."
      ]
    }
  ],

  /* ---------------------------------------------------------------------
     Mapping fiche de poste → ce qu'ils vérifient → preuve dans ton CV
     level: ok = tu as la preuve / warn = à préparer ou à formuler / gap = manque assumé
     --------------------------------------------------------------------- */
  mapping: [
    { grp: "Mission", req: "Recette des US/Epic et E2E de la squad", what: "Sais-tu concevoir et exécuter des scénarios de bout en bout, pas seulement des écrans ?", proof: "Accor : parcours réservation complet de la connexion à la confirmation, cas de test E2E. BRED : cahiers de recette sous Xray à partir des US.", level: "ok", qa: "q-journee" },
    { grp: "Mission", req: "Participer aux 3 Amigos et formaliser les tests d'acceptation (classique ou Gherkin)", what: "Raconte un atelier réel et montre un scénario Gherkin que tu as écrit.", proof: "Accor : formalisation Gherkin des scénarios du parcours réservation.", level: "ok", qa: "q-3amigos" },
    { grp: "Mission", req: "Challenger le PM sur les US et les tests d'acceptance", what: "Une story concrète où tu as trouvé un manque ou une ambiguïté avant la fabrication.", proof: "À raconter : angle plafond / cas limite / règle de gestion oubliée. Voir la réponse modèle.", level: "warn", qa: "q-challenge" },
    { grp: "Mission", req: "Vérifier la couverture des tests en liant les cahiers de test aux exigences (US)", what: "Peux-tu nommer la traçabilité dans un outil et montrer une matrice de couverture ?", proof: "Jira / Xray : cas de test liés aux US ; matrice de couverture et critères d'entrée/sortie chez Oodrive.", level: "ok", qa: "q-strategie" },
    { grp: "Mission", req: "Préparer les jeux de données et participer à l'élaboration des mocks pour les tests API", what: "Comment prépares-tu tes données ? As-tu déjà mocké un appel pour tester un écran ?", proof: "Jeux de données préparés à partir des règles métier (Accor, BRED). Mocks : à formuler honnêtement (Postman / Map Local Charles).", level: "warn", qa: "q-mocks" },
    { grp: "Mission", req: "Organiser les campagnes de tests et les exécuter en manuel ou en automatique", what: "Comment organises-tu une campagne : périmètre, ordre, critères d'entrée/sortie, suivi ?", proof: "Campagnes fonctionnelles, TNR et compatibilité chez Accor ; campagnes sous Xray chez BRED.", level: "ok", qa: "q-campagne" },
    { grp: "Mission", req: "Dérouler les tests de non-régression", what: "Comment maintiens-tu un référentiel TNR quand le produit bouge ?", proof: "Référentiel TNR sur les versions majeures chez Oodrive (3 produits) et Accor (apps iOS/Android).", level: "ok", qa: "q-campagne" },
    { grp: "Mission", req: "Analyser les résultats et remonter les anomalies", what: "Qu'est-ce qu'une bonne anomalie : que mets-tu dedans, qui re-testes-tu ?", proof: "Qualification avec analyse d'impact dans Jira/Xray (Accor) ; suivi jusqu'au re-test (BRED).", level: "ok", qa: "q-anomalie" },
    { grp: "Mission", req: "Communiquer sur l'état d'avancement de ses tests", what: "Quels indicateurs tu donnes à la squad chaque jour ?", proof: "Reporting d'avancement au daily (BRED) ; reporting Go/NoGo auprès du product management (Accor).", level: "ok", qa: "q-mep" },
    { grp: "Mission", req: "Rédiger et dérouler les scénarios end to end de la squad", what: "Différence entre ton scénario E2E et un cas de test d'écran ?", proof: "Parcours réservation Accor, de la connexion à la confirmation (dont paiement multi-devises).", level: "ok", qa: "q-strategie" },
    { grp: "Mission", req: "Rédiger le procès-verbal de recette", what: "Que contient un PV de recette, qui le signe, à quoi sert-il ?", proof: "Structure à préparer : périmètre, résultats par lot, anomalies résiduelles, réserves, décision, signatures. À raccrocher à tes bilans de recette.", level: "warn", qa: "q-pv" },
    { grp: "Mission", req: "Participer à la priorisation des scénarios à automatiser", what: "Sur quels critères choisis-tu ce qui passe en automatique ?", proof: "Ranorex pour la TNR Oodrive ; Appium en appui des ingénieurs d'automatisation chez Accor ; Playwright en side-project.", level: "ok", qa: "q-campagne" },
    { grp: "Mission", req: "Participer aux cérémonies agiles : daily, planning, démo, rétrospective", what: "Quel est ton rôle dans chacune ?", proof: "Agile / Scrum chez BRED et Accor depuis 2019 : daily, refinement, sprint planning, démo, rétrospective.", level: "ok", qa: "q-equipe" },
    { grp: "Transverse", req: "Contribuer à l'amélioration des pratiques et de l'outillage de test", what: "Qu'as-tu déjà changé dans la façon de tester d'une équipe ?", proof: "Oodrive : structuration complète de la pratique QA (modèles de plans de test, critères d'entrée/sortie, workflow d'anomalies Jira/Zephyr). Accor : Go/NoGo et repartition des campagnes.", level: "ok", qa: "q-industrie" },
    { grp: "Transverse", req: "Entretenir et mettre à jour le patrimoine documentaire de tests", what: "Comment gardes-tu la documentation vivante ?", proof: "Confluence, cahiers de recette Xray, modèles réutilisables (Oodrive, BRED).", level: "ok", qa: "q-strategie" },
    { grp: "Transverse", req: "Animer la communauté QA et l'amélioration continue", what: "As-tu déjà partagé une méthode avec d'autres QA ?", proof: "À raconter : partage de ton usage de l'IA et de ta méthode de conception de cas de test. Propose-le explicitement pour le chapter QA.", level: "warn", qa: "q-ia" },
    { grp: "Profil", req: "6 ans minimum de tests mobile, web et API en agile", what: "As-tu la séniorité attendue ?", proof: "15 ans de tests logiciels (2011–2026), 20 ans en IT ; web + mobile iOS/Android + API.", level: "ok", qa: "q-equipe" },
    { grp: "Profil", req: "Maîtrise des process et méthodologies de tests en agile (BDD, Gherkin)", what: "Pratiques-tu vraiment le Gherkin ou seulement le mot ?", proof: "Scénarios Gherkin rédigés sur le parcours réservation (Accor). Techniques ISTQB (partitions d'équivalence, valeurs limites, tables de décision, transitions d'état).", level: "ok", qa: "q-3amigos" },
    { grp: "Profil", req: "Maîtrise des outils de tests comme Jira, Squash", what: "Jira : oui. Squash : le connais-tu ou sauras-tu l'apprendre ?", proof: "Jira / Xray, Zephyr, TestRail, TestLink. Squash TM : non pratiqué — le dire franchement, puis la logique commune cas ↔ exigences ↔ campagnes et la prise en main en quelques jours (voir la mise en situation « premier mois »).", level: "gap", qa: "q-squash" },
    { grp: "Profil", req: "Expérience dans les tests avec l'IA", what: "Sais-tu utiliser l'IA pour tester ET contrôler ce qu'elle produit ?", proof: "Génération de cas de test assistée, prompt engineering (certificat Google / Coursera 2025), LLM locaux ; et test d'une brique d'IA précoce chez Profil Technology.", level: "ok", qa: "q-ia" },
    { grp: "Profil", req: "Expérience dans les tests d'API", what: "Sais-tu lire un contrat d'interface et rejouer une requête ?", proof: "Postman (REST, JSON, HTTP, SOAP), analyse des échanges réseau sous Charles Proxy, Swagger/OpenAPI à nommer, SQL Oracle et Mainframe pour le back.", level: "ok", qa: "q-api" },
    { grp: "Profil", req: "Connaissance des produits bancaires — un vrai plus", what: "Connais-tu les règles de l'épargne réglementée ?", proof: "BRED : facturation électronique et conformité réglementaire, TVA, B2B/B2C. Épargne : fiche à connaître (voir la section 06 du site).", level: "warn", qa: "q-epargne" },
    { grp: "Profil", req: "Certification ISTQB — un vrai plus", what: "Es-tu certifié ?", proof: "Formation ISTQB Foundation Level (Learning Tree, 2015) : alors dis « formé ISTQB Foundation », jamais « certifié ISTQB ».", level: "warn", qa: "q-istqb" },
    { grp: "Technique", req: "Connaissance des requêtes SQL", what: "Sais-tu écrire une requête de contrôle sur des données migrées ?", proof: "BRED : contrôles SQL sur la reprise des données de l'ancienne base COM vers la nouvelle base, sur la bonne source.", level: "ok", qa: "q-sql" },
    { grp: "Technique", req: "Outils de tests API : Swagger, Postman, SoapUI, REST", what: "Lesquels as-tu pratiqués ?", proof: "Postman : oui (certificat Coursera « Tests d'API avec Postman »). Swagger : lecture du contrat, génération de collection. SoapUI : à rafraîchir.", level: "warn", qa: "q-api" },
    { grp: "Technique", req: "Connaissance en prompt IA", what: "Sais-tu construire un prompt utile et en vérifier la sortie ?", proof: "Prompt engineering quotidien ; certificat « IA générative & Prompt Engineering » (Google / Coursera, 2025).", level: "ok", qa: "q-ia" },
    { grp: "Comportemental", req: "Organisation, autonomie, rigueur, proactivité", what: "Un exemple de prise d'initiative, un exemple d'organisation sous contrainte.", proof: "Mise en place des plateformes de test et de l'automatisation des tâches chez Profil Technology ; structuration QA chez Oodrive ; Lead QA chez Accor.", level: "ok", qa: "q-initiatives" },
    { grp: "Comportemental", req: "Capacités rédactionnelles et d'analyse", what: "Montre un écrit de test (cas, PV, rapport).", proof: "Cas de test, cahiers de recette, PV/bilans, reporting KPI (BRED, Accor, Oodrive).", level: "ok", qa: "q-pv" },
    { grp: "Comportemental", req: "Excellent relationnel, force d'adaptation, curiosité, équipe", what: "Comment travailles-tu avec un PO ou un dev qui ne veut pas corriger ton bug ?", proof: "Collaboration comptabilité / DSI / BA / devs (BRED) ; PO et équipe mobile multi-pays (Accor) ; support N3 en FR, EN et ES.", level: "ok", qa: "q-desaccord" }
  ]
});
