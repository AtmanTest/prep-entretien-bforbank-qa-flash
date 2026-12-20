/* =========================================================================
   Données v2 — questions complémentaires (mises en situation, profil),
   thèmes et questions à poser additionnelles.
   Toutes les réponses s'appuient sur des faits du CV 2026 ; les mentions
   « ✎ à personnaliser » désignent ce que toi seul peux remplir.
   ========================================================================= */
window.PREP = window.PREP || {};

(function () {
  var P = window.PREP;

  P.themes = P.themes.concat([
    { id: "situations", label: "Mises en situation" },
    { id: "profil", label: "Profil & mission" }
  ]);

  P.qa = P.qa.concat([

    /* ============================ MISES EN SITUATION ============================ */
    {
      id: "q-sit-souscription", theme: "situations",
      q: "Comment testeriez-vous chez nous un parcours de souscription Livret A, de la page d'ouverture jusqu'au compte visible sur le tableau de bord ?",
      short: "« Je le teste comme un parcours métier, pas comme un écran. Dans l'ordre. Un : les règles — unicité, identité, versement initial, plafond. Deux : le front. Trois : la cohérence avec le back. Quatre : la persistance — le compte doit apparaître partout. »",
      points: [
        "<b>Avant de toucher au clavier</b> : lire la US et ses critères d'acceptation, lister les règles métier applicables (unicité du Livret A par personne, versement minimal de 10 €, plafond de 22 950 € intérêts compris, éligibilité) et les soumettre en 3 Amigos.",
        "<b>Cas passants</b> : ouverture simple depuis un profil client éligible ; vérification écran par écran (validation de formulaire, récapitulatif, consentement) puis confirmation avec numéro de compte crédible.",
        "<b>Cas bloquants</b> : client déjà détenteur d'un Livret A (la règle d'unicité doit être opposée côté front ET back), champs obligatoires vides, identité incohérente, refus de débit du compte à supprimer.",
        "<b>Cas limites</b> : versement initial à 10 € pile, à 9,99 €, à 0 € ; saisie au plafond ; virgule, espaces, texte collé depuis un e-mail.",
        "<b>Vérifications au-delà du front</b> : appels API du parcours avec Postman ou Charles — statuts, messages d'erreur, contrat d'interface ; cohérence entre le solde affiché, le détail des opérations et ce que renvoie l'API du compte.",
        "<b>Fin de parcours</b> : le compte apparaît sur le tableau de bord, dans le relevé, dans les virements depuis/vers, en français et en anglais si multi-langue, sur mobile et web.",
        "<b>Livrable</b> : cahier de tests relié à la US dans l'outil de la squad, PV de recette avec réserves explicites."
      ],
      example: "C'est la méthode que j'appliquais chez Accor sur le parcours de réservation — le seul parcours où je suis allé jusqu'au paiement : mêmes réflexes, mais avec des montants qui engagent l'argent du client, donc des règles de gestion encore plus strictes à connaître avant de tester.",
      trap: "Dérouler le « chemin heureux » écran par écran sans avoir listé les règles métier. Sur un produit d'épargne, les cas qui comptent sont les cas limites — plafond, unicité, montant minimal — et c'est exactement ce qu'ils attendent d'entendre."
    },
    {
      id: "q-sit-versement", theme: "situations",
      q: "On vous demande de tester un versement sur Livret A. Quels jeux de données et quels cas limites préparez-vous ?",
      short: "« Autour des bornes : le minimum de 10 €, le plafond de 22 950 € intérêts capitalisés compris, la règle des intérêts par quinzaine, et l'unicité du compte. Les valeurs limites sont là où les défauts vivent. »",
      points: [
        "<b>Techniques ISTQB appliquées</b> : partitions d'équivalence (versement valide / trop petit / trop grand / nul) et valeurs limites aux bornes de chaque partition — je les ai utilisées quotidiennement, la formation ISTQB m'a juste donné le vocabulaire.",
        "<b>Jeux de données à préparer</b> : compte solde 0 ; compte à 22 949,99 € ; compte pile au plafond ; compte avec intérêts courus non capitalisés qui font dépasser le plafond ; client avec un second Livret A ailleurs ; compte clôturé ou en opposition.",
        "<b>Cas de versement</b> : 10 € exact, 9,99 €, montants non entiers si la règle est au multiple de 10 € (c'est le cas du Livret A : versements par multiple de 10 € — à vérifier dans vos critères d'acceptation), virement instantané vs différé, double soumission par double clic.",
        "<b>Règle de quinzaine</b> : un versement le 14 tarde produit des intérêts à partir du 16, un versement le 15 à partir du 16 aussi — les cas au changement de quinzaine sont des réservoirs à anomalies.",
        "<b>Vérifications back</b> : l'API refuse bien ce que le front ne devrait pas laisser passer (contrôle de plafond côté serveur, pas seulement côté navigateur) ; cohérence solde + détail des opérations + écriture comptable si j'y ai accès.",
        "<b>Non-régression</b> : chaque cas trouvé rejoint le référentiel TNR de la squad avec ses données de reprise documentées."
      ],
      example: "À la BRED, c'est exactement ce raisonnement que j'appliquais à la reprise de données de l'ancienne base COM vers la nouvelle : les cas limites n'étaient pas dans les US, je les déduisais des règles métier et je les faisais valider en atelier. C'est ce qui a attrapé les écarts de reprise le plus tôt.",
      trap: "Réciter des montants réglementaires sans prévenir que vous les vérifiez la veille : les taux et règles bougent (1er février, 1er août). Dites « je vérifie la règle en vigueur et je teste contre elle » — c'est plus fort que n'importe quel chiffre débité de mémoire."
    },
    {
      id: "q-sit-nogo", theme: "situations",
      q: "C'est le go/no-go. Vous avez une anomalie ouverte de criticité moyenne que le dev veut livrer. Vous dites quoi ?",
      short: "« Je n'impose pas, j'éclaire. J'arrive au go/no-go avec les faits : ce que l'anomalie casse, pour combien de clients, avec ou sans contournement, et la décision se prend en connaissance de cause — et par écrit. »",
      points: [
        "<b>Je qualifie avant de négocier</b> : périmètre réel (tous clients ou un cas de données précis ?), reproductibilité, sévérité vs criticité — un défaut rare mais bloquant pour un profil peut être critique.",
        "<b>J'amène des éléments factuels</b> : fréquence de reproduction, journal et échange API, capture, utilisateurs impactés si je peux les estimer, et une proposition de contournement testée.",
        "<b>Je propose trois options</b> : corriger maintenant, livrer avec réserve documentée au PV de recette, reporter la fonctionnalité derrière un flag — la squad choisit, je ne bloque pas seul dans mon coin.",
        "<b>La traçabilité protège tout le monde</b> : si on livre avec la réserve, elle est écrite au procès-verbal, avec le risque accepté et le nom de qui l'accepte. Ce n'est pas un procès, c'est le métier.",
        "<b>Si la décision est « go » et que je ne suis pas d'accord</b> : je la respecte, je la consigne, j'ajoute le cas au plan de surveillance post-release — pas de guerre de tranchées.",
        "<b>Après coup</b> : à la rétrospective, je remonte la cause — critère d'acceptation flou, test trop tardif — pour que ça ne se reproduise pas."
      ],
      example: "Chez Accor, mes bilans de recette se terminaient par un go/no-go argumenté auprès du product management : c'était exactement ce rituel. Le jour où la position QA a compté, c'est parce que les faits étaient là avant le débat.",
      trap: "Deux travers opposés : le QA qui dit « non blocage total » sans proposition (il devient un obstacle), et celui qui cède sans tracer (il devient une roue de secours sans mémoire). L'un et l'autre coûtent la confiance."
    },
    {
      id: "q-sit-urgence", theme: "situations",
      q: "À deux heures d'une mise en production, une régression est détectée. Que faites-vous ?",
      short: "« D'abord contenir. En quelques minutes, je qualifie : la panne touche-t-elle un parcours critique ? Ensuite je décide : go avec réserve, correctif express, ou report. À ce moment-là, le vrai danger n'est pas le défaut. C'est l'agitation. »",
      points: [
        "<b>Qualifier vite et bien (10–15 min max)</b> : reproductible ? sur quel build ? quel parcours, quel profil de données, quel OS si mobile ? le défaut bloque-t-il le cœur ou un angle ?",
        "<b>Informer immédiatement</b> : un message factuel au canal de la release — ce qu'on observe, depuis quand, ce que je fais — avant même d'avoir tout analysé. Le silence est pire que la mauvaise nouvelle.",
        "<b>Évaluer le correctif</b> : un fix de dernière minute doit être repassé en TNR ciblée, pas seulement validé sur le cas d'origine. C'est là qu'on crée les régressions du lendemain.",
        "<b>Décision avec le PO / release manager</b> : go, go avec réserve consignée, ou report. Mon avis est technique et documenté ; la décision est partagée.",
        "<b>Si on part</b> : plan de surveillance post-release resserré sur la zone touchée, cas de test ajouté au référentiel, analyse de cause à froid.",
        "<b>Fond</b> : deux heures avant la MEP, ce défaut est déjà un symbole — l'enjeu est de ne jamais revivre ça, en décalant les tests et en sécurisant la TNR automatisée sur ce périmètre."
      ],
      example: "Chez Oodrive, les versions majeures du cloud chiffré partaient avec des fenêtres de mise en production strictes ; la pression du créneau était réelle, et ce qui nous sauvait, c'était que les campagnes de non-régression et les critères d'entrée/sortie étaient écrits noir sur blanc depuis que j'avais structuré la pratique QA de l'éditeur.",
      trap: "Chercher seul dans son coin pendant quarante minutes sans prévenir. À deux heures d'une release, le premier réflexe est la communication, pas l'enquête."
    },
    {
      id: "q-sit-backretard", theme: "situations",
      q: "L'API de la squad back n'est pas prête pour votre sprint. Comment avancez-vous sans rester bloqué ?",
      short: "« Je teste contre le contrat : mocks et exemples conformes à la spec OpenAPI. Le front peut être validé à 90 % contre un mock fidèle ; ce qui reste pour la fin, c'est la cohérence front/back réelle. »",
      points: [
        "<b>Récupérer le contrat d'interface</b> : spec Swagger/OpenAPI ou à défaut l'exemple JSON du back ; s'il n'existe pas, c'est déjà une alerte US — un contrat absent est un risque de recette.",
        "<b>Construire les mocks avec les cas métier</b> : réponses valides, mais aussi erreurs métier (plafond dépassé, compte clôturé, 401/403/409/500) et lenteur simulée — le front doit être beau même quand le back est laid.",
        "<b>Vérifier les états front contre mock</b> : messages d'erreur affichés, champs optionnels absents, formats de date et de montant, retries, double-clic.",
        "<b>Préparer la suite</b> : cahier de tests de cohérence réelle prêt à rouler dès la dispo du back, jeux de données partagés avec le QA de la squad back.",
        "<b>Anticiper en 3 Amigos</b> : la dépendance back doit être vue à la planification, pas à J-1 — proposer de découper la US (front mockable d'abord) est un sujet de refinement légitime.",
        "<b>En pratique chez moi</b> : j'ai souvent travaillé avec des briques back indisponibles ou lentes (mainframe à la BRED, services tiers chez Oodrive) ; le mock n'est pas un jouet, c'est un engagement de contrat."
      ],
      example: "À la BRED, la chaîne décisionnelle de la facturation électronique dépendait du SI bancaire — mainframe, formats d'échange : impossible de « juste attendre ». Je testais le front et les formats contre des jeux de données et des réponses conventionnées, puis je revalider la cohérence réelle quand la brique était dispo.",
      trap: "Dire « j'attends que le back soit prêt » — c'est exactement l'aveu d'un QA passif. Mais l'inverse existe aussi : tester contre un mock qu'on a soi-même inventé ne prouve rien. Le mock doit venir du contrat partagé."
    },
    {
      id: "q-sit-postprod", theme: "situations",
      q: "Trois jours après la mise en production, un client signale une anomalie d'affichage. C'est votre problème ? Que faites-vous ?",
      short: "« C'est mon problème dès qu'il touche la qualité livrée, oui. Mon rôle : reproduire, délimiter, alimenter le correctif, et m'assurer que la TNR l'empêche de revenir. »",
      points: [
        "<b>Traiter le signal, pas le bruit</b> : reproduire d'abord — même profil, mêmes données, mêmes OS/navigateur que le client ; si je ne reproduis pas, je documente précisément ce que j'ai tenté.",
        "<b>Délimiter vite</b> : touche-t-on à un parcours critique (argent, souscription) ? quel périmètre d'OS, de version, de profil ? le crash est-il visible dans Crashlytics ou les logs ?",
        "<b>Anomalie actionnable</b> : les mêmes éléments qu'en recette — contexte, données, journal, attente vs réalité — plus l'impact client réel. Un bug de prod mérite le meilleur ticket.",
        "<b>Circuit court</b> : en production, la priorité et le circuit de correctif appartiennent au run ; je fournis tout ce qui accélère le diagnostic, y compris l'analyse d'échanges réseau si j'y ai un équivalent.",
        "<b>Boucler</b> : le cas rejoint le référentiel de non-régression, et à la rétrospective je pose la question du « pourquoi la recette ne l'a pas vu » : données manquantes, OS non couvert, hypothèse fausse ?",
        "<b>Support N3 assumé</b> : j'ai fait neuf ans et dix mois de support N3 chez un éditeur — l'aller-retour client n'est pas une corvée pour moi, c'est une source de cas de test."
      ],
      example: "Chez Oodrive, j'étais le support niveau 3 des comptes clés : diagnostic, reproductibilité, escalade ciblée. Et chez Profil Technology, le N3 en français, anglais et espagnol faisait partie du poste — le client qui appelle est le meilleur testeur de bout de chaîne qu'il soit.",
      trap: "Répondre « ce n'est pas mon périmètre, je teste en recette ». Dans une squad, la qualité est une responsabilité partagée jusqu'en production — le QA qui s'en lave les mains signe la fin de la boucle d'apprentissage."
    },
    {
      id: "q-sit-outil", theme: "situations",
      q: "Chez nous vous allez utiliser Squash et un outil d'automatisation que vous ne connaissez pas. Votre premier mois se passe comment ?",
      short: "« Je ne découvre pas un outil : je découvre une manière de travailler. Trois gestes. J'observe les habitudes de la squad. Je reproduis ce qui existe. Puis je propose. Et je m'appuie sur les équivalents que je connais : Xray, Zephyr, TestRail — même logique que Squash. »",
      points: [
        "<b>Semaine 1 — observer</b> : lire l'existant (référentiel de tests Squash, conventions de nommage, liens vers les US, critères de la DoD), reproduire une campagne déjà déroulée à l'identique.",
        "<b>Semaine 1 aussi — dire la vérité sur l'outil</b> : « Squash, je ne l'ai pas pratiqué ; j'ai administré des référentiels sur Xray, Zephyr et TestRail, la logique cas ↔ exigences ↔ campagnes est la même. » C'est un verrou de deux jours, pas un risque de recrutement.",
        "<b>Semaine 2-3 — contribuer</b> : premiers cas écrits dans Squash relus par un pair, premiers jeux de données documentés ; l'automatisation vient quand le besoin est stabilisé, pas avant.",
        "<b>Sur l'outil d'automatisation</b> : ma référence d'apprentissage, c'est Accor où j'ai pris Appium en main sur le tas, puis Playwright en side — je commence par faire tourner et faire passer les suites existantes, j'écris un cas simple de bout en bout, je remonte les irritants.",
        "<b>Semaine 4 — proposer</b> : à ce stade seulement, je compare avec mes pratiques (traçabilité, mutisation des cas, données de reprise) et je propose deux ou trois améliorations concrètes, pas un plan de transformation.",
        "<b>Filet de sécurité</b> : je documente mes apprentissages au fil de l'eau — dans une équipe QA, un outil appris seul ne doit le rester que quelques jours."
      ],
      example: "Chez Oodrive, l'automatisation Ranorex n'existait pas : je l'ai installée, montée en compétence, et industrialisée sur la non-régression multi-OS en quelques semaines — en commençant par des scénarios stables et à haute valeur, jamais par les plus beaux techniquement.",
      trap: "Le piège est dans l'autre sens : promettre de « tout moderniser » le premier mois. Une squad qui a ses habitudes (les leurs, pas les vôtres) se respecte — on propose après avoir livré en leur style, pas avant."
    },
    {
      id: "q-sit-piste", theme: "situations",
      q: "Un client n'arrive pas à souscrire à un produit d'épargne. Vos tests de bout en bout, eux, passent. Où regardez-vous ?",
      short: "« Si mes tests passent et que le client échoue, la différence est dans les données, l'environnement ou le profil. Je cherche l'écart entre mon monde et le sien — c'est là que la fuite vit. »",
      points: [
        "<b>Reproduire avec SON contexte</b> : profil client (type d'identité, produits déjà détenus, statut du compte), appareil, OS, navigateur, version d'app, pays/langue, type de connexion.",
        "<b>Données d'abord</b> : mon jeu de recette est « propre » par construction ; le client réel a un historique — compte joint, ancien produit clôturé, proscription, contrôle KYC en cours. La règle d'unicité du Livret A tombe souvent ici.",
        "<b>Environnement ensuite</b> : la prod a des choses que la recette n'a pas — certificats, délais réels des API partenaires, horaires de batch, données de référence différentes.",
        "<b>Contrat d'interface</b> : un champ optionnel côté back mais attendu côté front sur certains profils, une date au format region-dependent, un message d'erreur non géré qui devient écran noir.",
        "<b>Mémoire de la squad</b> : je cherche si quelqu'un a vu — anomalies similaires, tickets N3, logs d'incidents. Un cas client isolé est souvent le deuxième du nom.",
        "<b>Si je reproduis</b> : anomalie qualifiée avec le contexte complet. <b>Si je ne reproduis pas</b> : je documente la liste des pistes écartées — c'est utile à celui qui reprendra — et je garde le cas vivant jusqu'à compréhension."
      ],
      example: "C'est exactement le métier de N3 que j'ai fait neuf ans chez Profil Technology : des clients sur des machines que je n'avais jamais vues, avec des configurations qu'on n'avait jamais testées. La discipline n'a pas changé en passant à la recette : écarter méthodiquement, documenter ce qui est écarté.",
      trap: "Conclure « chez moi ça marche » et clore. C'est la phrase qui a coûté le plus de pannes à des équipes QA du monde entier. « Chez moi ça marche » est le début du travail, pas la fin."
    },

    /* ============================ PROFIL & MISSION ============================ */
    {
      id: "q-tjm", theme: "profil",
      q: "Quelles sont vos prétentions — votre TJM ?",
      short: "« Je suis en SASU, en facturation directe — pas de surcouche ESN — mon TJM cible est ✎ [montant] €, ajustable selon la durée et le périmètre. » — court, factuel, puis silence.",
      points: [
        "<b>Le cadre d'abord</b> : SASU ATMAN, facturation directe possible ou sous-traitance via leur ESN si leur process l'exige ; missions longues privilégiées — c'est écrit en bas de mon CV.",
        "<b>La valeur se justifie avant le prix</b> : quinze ans de recette, trois ans en banque (BRED), trois ans et demi de lead QA mobile (Accor, 100+ pays) — un TJM senior est cohérent avec le niveau d'autonomie attendu sur cette fiche de poste.",
        "<b>Ne jamais lâcher un chiffre flou</b> : ✎ fixer avant l'entretien un TJM cible ET un plancher, en regardant le marché QA senior banque en Île-de-France — et une durée d'engagement qui les justifie.",
        "<b>S'ils demandent « et en ESN ? »</b> : c'est une autre mécanique — le même net pour moi suppose un brut plus élevé chez l'intermédiaire ; dire les deux chiffres clairement évite les malentendus de fin de négociation.",
        "<b>Si c'est au-dessus de leur grille</b> : c'est une conversation de périmètre, pas de rabais — ce que la squad gagne en QA autonome et senior a un prix qui se discute, se justifie, et ne s'excuse pas.",
        "<b>Ne jamais</b> : donner un chiffre sous la pression dans la seconde, ni demander le leur en premier sur un ton de négociateur. « Ce poste se situe sur une fourchette senior, mon cible est ✎… »"
      ],
      example: "✎ à personnaliser — c'est LE nombre que toi seul connais : ton TJM cible, ton plancher, et ta durée d'engagement minimum. Fixe-les par écrit avant l'entretien, ce chiffre doit sortir sans hésitation.",
      trap: "Bargigner au téléphone avant même d'avoir vendu la valeur, ou — inverse — refuser de donner un chiffre (« tout dépend du contexte ») : ça se lit comme de l'impréparation. Un freelance de quinze ans sait son prix."
    },
    {
      id: "q-dispo", theme: "profil",
      q: "Quelles sont vos disponibilités et vos conditions de travail ? Le poste exige la présence à La Défense, deux jours de télétravail maximum.",
      short: "« Disponible immédiatement, en SASU, en facturation directe ou via votre partenaire si c'est votre cadre. Paris-Île-de-France, présent sur site — deux jours de télétravail me conviennent parfaitement. »",
      points: [
        "<b>Immédiateté réelle</b> : selection en cours sur d'autres pistes, mais ce poste est prioritaire s'il me convient — c'est une information, pas un argument de soumission.",
        "<b>Le rythme du plateau est connu</b> : régie, deux jours de télétravail maximum, locaux à Paris La Défense — c'est écrit dans l'expression de besoin ; je le confirme sans négociation parce que je l'ai lu.",
        "<b>Contractuel</b> : SASU, facturation directe (zéro surcoût d'intermédiation) ou sous-traitance via leur ESN — les deux fonctionnent, à eux de dire ce qui est le plus simple côté process.",
        "<b>Durée</b> : missions longues privilégiées — un programme d'adaptation du positionnement de BforBank se compte en trimestres, pas en semaines ; c'est exactement ce que je cherche.",
        "<b>Ancienneté demandée</b> : six ans minimum sur tests web/mobile/API — quinze ans au compteur : sur ce point la réponse est une évidence, pas un argument.",
        "<b>Et si on propose plus tard</b> : rester précis sur sa date de disponibilité et la tenir — la crédibilité d'un freelance se joue sur ce détail."
      ],
      example: "Mon CV l'annonce en pied de page : disponible immédiatement, missions longues privilégiées, Paris/IDF, sur site ou hybride. Rien à inventer — relire son propre CV avant l'entretien évite les surprises.",
      trap: "Négocier le télétravail dès l'entretien alors que la fiche dit « 2 jours maximum » : ça envoie le signal d'un consultant qui a lu l'annonce mais pas le contexte. Le rythme du plateau est connu — il se discute après la signature, jamais avant."
    },
    {
      id: "q-freelance-why", theme: "profil",
      q: "Pourquoi le statut freelance ? Pourquoi des missions longues ? On ne risque pas de vous perdre au bout de trois mois ?",
      short: "« Je suis freelance depuis 2019 et mes missions font deux à six ans — parce que je ne vends pas des heures, je vends de la maîtrise métier. Une culture test ne s'installe qu'avec de la continuité. »",

      points: [
        "<b>Des preuves de durée, pas des intentions</b> : Profil Technology — 9 ans 10 mois ; Accor — 3 ans 4 mois ; BRED — 3 ans ; Oodrive — 2 ans 4 mois. Quatre missions longues, zéro départ au bout de trois mois.",
        "<b>Le pourquoi métier</b> : la valeur d'un QA vient de la mémoire du produit — les cas limites, les zones cassables, l'historique des anomalies. Cette mémoire ne se construit qu'en durée.",
        "<b>Le pourquoi statut</b> : la SASU me permet de choisir la continuité et la proximité produit plutôt que la rotation — c'est le modèle inverse du mercenaire.",
        "<b>Ce que je cherche ici</b> : une tribe avec des produits vivants (épargne, parcours front), une vraie squad avec des 3 Amigos réels, un programme long — exactement ce que leur fiche de poste décrit.",
        "<b>La question inversée si elle arrive</b> : « de votre côté, la mission s'inscrit sur quelle durée prévue ? » — leur réponse vaut plus que n'importe quelle garantie.",
        "<b>Zéro état d'âme</b> : ne jamais dire « le salariat ne me convenait pas » — je choisis la SASU pour ce qu'elle apporte, pas pour ce que l'autre statut aurait de mauvais."
      ],
      example: "Mes chiffres de fidélité tiennent en quatre missions : 2 à 6 ans chacune, chez des clients qui m'ont gardé parce que le contexte valait le détour — Accor m'a confié le parcours de réservation, Oodrive la structuration complète de la pratique QA de trois produits.",
      trap: "Le vrai fond de la question est « allez-vous nous claquer ? ». Y répondre par des principes sans chiffres, c'est ne pas avoir compris la question. Citer les durées réelles la ferme en dix secondes."
    },
    {
      id: "q-attentes", theme: "profil",
      q: "Qu'attendez-vous de cette mission ? De nous ?",
      short: "« Trois choses. Une vraie squad : le QA y compte avant le code, les 3 Amigos l'annoncent. Un vrai produit métier : des règles qui ont des conséquences. Et un chantier d'amélioration continue, pas seulement de l'exécution. »",
      points: [
        "<b>Sur l'équipe</b> : la fiche parle de 3 Amigos, de challenger le PM, de communauté QA — je cherche un endroit où c'est vécu et pas seulement écrit. C'est précisément ce que mes questions du début leur posent en miroir.",
        "<b>Sur le produit</b> : l'épargne est le métier où une règle de plafond mal testée devient un problème client et réglementaire — le QA y a un vrai rôle, pas décoratif.",
        "<b>Sur la transformation</b> : la fiche demande de « contribuer à la professionnalisation des méthodes » avec le test manager — après avoir structuré la QA d'Oodrive de zéro, c'est le chantier que je cherche.",
        "<b>Sur le contexte</b> : un programme de reconquête (nouveau positionnement, expansion européenne annoncée dans l'expression de besoin) = des parcours qui bougent, donc du test qui compte tous les sprints.",
        "<b>Ce que je n'attends pas</b> : on me demande rarement ce que j'attends du client — ne pas en profiter pour faire la liste des exigences (salaire, télétravail, matériel) : ce serait un contresens total.",
        "<b>Refermer en une phrase</b> : « En clair : je cherche un endroit où je serai encore là dans trois ans à connaître les produits mieux que tout le monde. »"
      ],
      example: "C'est exactement le schéma qui a marché à l'époque Oodrive : on m'a laissé structurer la pratique — modèles de plans, critères entrée/sortie, workflow d'anomalies — tout en exécutant la recette des trois produits. Exécuter ET faire progresser, c'est la combinaison que je cherche à nouveau.",
      trap: "Répondre « je cherche une équipe sympa et des projets innovants » : n'importe qui peut dire ça de n'importe quelle entreprise. Une attente crédible se branche sur UN détail de LEUR fiche de poste — ici : la communauté QA et la transformation des méthodes."
    },
    {
      id: "q-echec", theme: "profil",
      q: "Racontez-moi un échec. Une anomalie que vous avez laissée passer.",
      short: "« Le plus gros m'est chez un éditeur. Un défaut n'existait que chez le client, parce que notre environnement de test était trop propre. Depuis, sur chaque projet que je monte, les données de test sont documentées comme un contrat. »",
      points: [
        "<b>La structure attendue</b> : le contexte, ce qui a fuié, pourquoi mes tests ne l'ont pas vu, ce que j'ai fait dans l'urgence, ce qui a changé depuis. En six phrases, sans s'apitoyer ni s'excuser trois fois.",
        "<b>Pourquoi l'échec est réel et pas cosmétique</b> : « je suis trop perfectionniste » est une auto-satisfaction. Le recruteur veut voir la mécanique d'apprentissage, pas un défaut inventé.",
        "<b>Le changement doit être systémique</b> : pas « je ferai plus attention » — une nouvelle règle : données de test hétérogènes obligatoires, revue des hypothèses de jeu de données en 3 Amigos, cas client en non-régression.",
        "<b>Assumer le coût</b> : dire ce que la fuite a coûté (image, temps, client agacé) montre qu'on mesure ce qu'on dit.",
        "<b>Le refermer sans drame</b> : un QA de quinze ans a forcément vu des choses passer — celui qui n'a jamais eu de fuite soit ment, soit n'a testé que des maquettes.",
        "<b>✎ à personnaliser</b> : choisir un souvenir VRAI de fuite — un seul, récent, avec une vraie conséquence et un vrai changement de pratique. Le mien est ci-dessous ; remplace-le par le tien si tu préfères un autre récit."
      ],
      example: "✎ à personnaliser — trame du mien à valider dans tes mots : chez Profil Technology, en début de poste, un défaut de filtrage n'apparaissait que sous une configuration Windows précise de certain clients ; nos plateformes de test étaient trop homogènes. Conséquence : tickets N3 en rafale. Ce qui a changé : j'ai monté les plateformes multi-OS et les images système variées comme un livrable de test à part entière — plus tard, cette discipline est devenue mon réflexe partout où je suis passé.",
      trap: "Trois échecs classiques : l'anti-échec vaniteux (« je travaille trop »), l'échec sans conséquence (« une faute de frappe dans un document »), et l'échec dont quelqu'un d'autre est coupable. Les trois se repèrent immédiatement."
    },
    {
      id: "q-banque-line", theme: "profil",
      q: "Utilisez-vous une banque en ligne ? BforBank, peut-être ?",
      short: "« Oui, je suis client ✎ [banque] — et si je n'étais pas client BforBank, je vous dirais ce que j'ai vu de votre parcours en le testant comme un QA : c'est mon réflexe professionnel. »",
      points: [
        "<b>Ne jamais mentir sur ce point</b> — c'est vérifiable en un appel. Pas client ? Dire la vérité puis basculer sur ce qui compte : « je ne suis pas client, mais j'ai parcouru votre site comme un testeur — et voici trois choses que j'ai regardées. »",
        "<b>La préparation concrète qui impressionne</b> : ouvrir bforbank.com AVANT l'entretien, dérouler le simulateur de souscription, lire la FAQ Livret A et les conditions de Bfor+, noter deux remarques de parcours vécues — c'est une demi-heure et ça transforme la réponse.",
        "<b>Regard QA, pas consommateur</b> : clarté des règles de gestion affichées (plafond, délais de mise à disposition des fonds), gestion des erreurs de saisie, cohérence des montants annoncés vs conditions — ce sont des angles de test, pas des doléances.",
        "<b>Regard utilisateur, aussi</b> : un défaut d'ergonomie qu'on a soi-même rencontré vaut dix théories — cite-le en une phrase, avec la fonctionnalité visée.",
        "<b>Pourquoi ils posent la question</b> : pas pour vendre — pour voir si le sujet les intéresse assez pour qu'on ait regardé SPONTANÉMENT. L'enjeu est la curiosité, pas la fidélité.",
        "<b>✎ à personnaliser</b> : ta banque réelle, et tes deux observations de parcours faites sur leur site — à noter avant de venir, dans tes mots."
      ],
      example: "✎ à personnaliser — remplis avec ton expérience réelle. Ma préparation à moi : j'ai parcouru le parcours de souscription et la FAQ de bforbank.com ; j'y note les écarts entre le discours commercial (« 3,5 % pendant 12 mois ») et les conditions réelles — c'est exactement la frontière que la QA doit protéger dans les textes affichés.",
      trap: "Le mensonge (« oui je suis client BforBank ») est le seul échec possible ici — il est éliminatoire s'il est découvert, et il l'est souvent. Et l'inverse existe : « je ne suis pas client » dit sans préparation ni curiosité fermant la conversation. La bonne réponse est toujours « pas client, MAIS voici ce que j'ai regardé »."
    },
    {
      id: "q-anglais", theme: "profil",
      q: "Votre anglais est-il opérationnel ? L'équipe travaille avec des équipes européennes.",
      short: "« Oui. Niveau B2, TOEIC en préparation. Et surtout de l'anglais pratiqué : neuf ans de support international, des collègues non-francophones chaque jour, et l'anglais comme langue de travail chez Accor. »",
      points: [
        "<b>Le niveau revendiqué est le niveau réel</b> : B2 au CV — pas C2, pas « courant » : un niveau assumé est crédible, un niveau gonflé s'effondre à la première relance.",
        "<b>La preuve par la pratique</b> : support N3 en anglais pendant des années chez Profil Technology/Bitdefender (clients et équipes internationaux), échanges quotidiens en anglais chez Accor — le contexte l'imposait.",
        "<b>L'entraînement en cours</b> : préparation TOEIC 4 compétences — le message est « c'est un niveau vivant, en progression », pas un niveau figé depuis l'école.",
        "<b>Ce que le poste exige vraiment</b> : écrits techniques, daily en anglais éventuelle, lecture de specs — B2 les couvre ; l'entretien se déroule en français, la vraie question est la fluidité en réunion.",
        "<b>La proposition qui ferme</b> : « si une partie de l'entretien doit se passer en anglais, je suis disponible pour la suite du process ».",
        "<b>Les autres langues</b> : espagnol professionnel, bengali courant — à citer en une seconde en fin de réponse, pas en liste."
      ],
      example: "Neuf ans de support technique en français, anglais et espagnol — le support international, c'est de l'anglais au téléphone avec un utilisateur frustré, pas un niveau d'examen. Si vous avez des specs ou une daily en anglais, l'écrit comme l'oral sont opérationnels.",
      trap: "Répondre « mon anglais est correct » — c'est la formulation française qui veut tout et rien dire. Un niveau, une preuve, une disponibilité : la réponse est finie en quinze secondes."
    },

    /* ============================ RECETTE — compléments ============================ */
    {
      id: "q-journee", theme: "recette",
      q: "Racontez-nous une itération type chez Accor : des 3 Amigos à la mise en production.",
      short: "« Tout commence au refinement. Je lis l'US. Je pose les questions de testabilité. J'écris les critères en Gherkin si l'US part en automatisation. Et les cas de test s'écrivent pendant que le code s'écrit. Pas après. »",
      points: [
        "<b>Début de sprint</b> : sprint planning et refinement — je challenge les critères d'acceptation, je signale ce qui n'est pas testable en l'état, j'estime la charge de test par US.",
        "<b>Trois Amigos à la demande</b> : PO, dev, QA sur une US à risque — on fige le comportement attendu AVANT fabrication, sous format Gherkin pour les scénarios automatisables.",
        "<b>En cours de sprint</b> : conception des cas et des jeux de données dès que le contrat d'interface est stable (pas quand le code est fini) ; exécution au fil des builds — la non-régression ciblée tourne, les anomalies entrent dans Jira/Xray avec criticité, journal, capture, données.",
        "<b>Le fil quotidien</b> : daily — l'avancement, les points durs, ce qui bloque ; les anomalies discutables se règlent à ce moment-là, pas en comité.",
        "<b>Fin de sprint</b> : campagne de validation sur le build de release — parcours critiques sur appareils réels et BrowserStack, TestFlight pour les builds mobiles ; bilan de recette avec indicateurs (cas exécutés, passés, bloquants ouverts) et go/no-go argumenté au product management.",
        "<b>Démo et rétrospective</b> : la démo montre ce qui marche ; la rétro est là où je porte les sujets qualité — ce qui a fuié, ce qui a ralenti, la prochaine amélioration du référentiel TNR."
      ],
      example: "C'est le rythme réel de l'équipe « parcours de réservation » chez Accor : des sprints où le QA était dans la fabrication dès le refinement — et une release mobile tous les cycles, avec ses montées de version TestFlight, ses validations store et ses plans de repli.",
      trap: "Réciter les cérémonies Scrums comme un cours (daily, planning, rétro…). La valeur est dans les verbes du QA : je challenge, j'écris pendant le sprint, je tranche au go/no-go. Les cérémonies sont le décor, pas le film."
    }
  ]);

  P.ask.push({
    group: "Le cadre de la mission",
    items: [
      { q: "Comment se répartit la charge entre projets d'évolution et maintenance / correction sur le squad Front Épargne ?", why: "Ça décide de la journée type : concevoir des tests de nouveautés ou dérouler de la non-régression." },
      { q: "Qu'attendez-vous concrètement d'un nouveau QA à trois mois — qu'est-ce qui dira que la mission est réussie ?", why: "Tu sors avec les critères de réussite du client dans la bouche du client : inestimable pour la période d'adaptation ET pour la conclusion." }
    ]
  });
})();
