window.S1_MODULES = [
  {
    id: "intro-eco",
    title: "Introduction à l'Économie",
    badge: "Fondamentaux",
    overview: "Analyse approfondie de la rareté, de la rationalité, des circuits macro-comptables, des défaillances de marché et des grandes écoles économiques.",
    chapters: [
      {
        title: "Chapitre 1 : Rareté, arbitrages, FPP et coût d'opportunité",
        deepExplanation: "La science économique étudie l'affectation de ressources rares (temps, capital, matières, travail) à des besoins illimités et hiérarchisés. La Frontière des Possibilités de Production (FPP) modélise l'arbitrage maximal entre deux biens à technologie donnée. Sa concavité traduit la loi des coûts d'opportunité croissants due à la spécialisation imparfaite des facteurs.",
        rules: [
          "Coût d'opportunité marginal de X en termes de Y : CMT_{XY} = -ΔY / ΔX.",
          "Efficience productive : point sur la FPP ; gaspillage/chômage : point intérieur ; croissance : déplacement vers l'extérieur."
        ],
        workedExample: "Une économie produit des biens alimentaires (A) et industriels (I). Si elle passe de (A=80, I=60) à (A=100, I=35), le renoncement total est 25 unités de I pour +20 de A, soit 1,25 I par unité de A.",
        exercises: [
          {
            q: "À partir de la FPP I = 200 - 0,5·A² (avec A ≥ 0), calcule le coût d'opportunité marginal de A lorsque A passe de 10 à 12.",
            hint: "Calcule I(10) et I(12), puis divise |ΔI| par ΔA.",
            solution: "I(10) = 200 - 50 = 150 ; I(12) = 200 - 72 = 128. |ΔI|/ΔA = 22 / 2 = 11 unités de I par unité de A."
          },
          {
            q: "Un pays subit une catastrophe détruisant 20% de son stock de machines mais sans perte humaine. Quel effet sur la FPP ?",
            hint: "Distinction entre déplacement de la courbe et mouvement le long de la courbe.",
            solution: "Contraction (déplacement vers l'intérieur) de la FPP, particulièrement marquée sur l'axe des biens intensifs en capital."
          }
        ]
      },
      {
        title: "Chapitre 2 : Agents, circuit économique et équilibre emplois-ressources",
        deepExplanation: "Le circuit économique relie les secteurs institutionnels par des flux réels (biens, services, facteurs) et monétaires (revenus, paiements, épargne, crédit). À l'échelle nationale, la comptabilité nationale impose l'égalité entre ressources disponibles et emplois finaux.",
        rules: [
          "Équation fondamentale : PIB + M = CF + FBCF + ΔStocks + X.",
          "Revenu disponible brut (RDB) = Revenus primaires + Transferts reçus - Prélèvements obligatoires."
        ],
        workedExample: "Si PIB=1200, M=400, CF=850, FBCF=300, ΔStocks=20, X=430 ⇒ Ressources=1600, Emplois=1600 (équilibre vérifié).",
        exercises: [
          {
            q: "Un ménage perçoit 9 000 DH de salaires, 1 500 DH de dividendes, 500 DH d'allocations, paie 1 200 DH d'impôts/cotisations et consomme 7 800 DH. Calcule son RDB et son épargne.",
            hint: "RDB = (9000+1500+500) - 1200 ; Épargne = RDB - C.",
            solution: "RDB = 9 800 DH ; Épargne = 9 800 - 7 800 = 2 000 DH."
          }
        ]
      },
      {
        title: "Chapitre 3 : Défaillances de marché et courants de pensée",
        deepExplanation: "Lorsque les hypothèses de concurrence pure et parfaite sont violées, le marché échoue à optimiser le bien-être collectif : externalités, biens collectifs, monopoles naturels et asymétries d'information (sélection adverse, aléa moral).",
        rules: [
          "Taxe pigouvienne : internalise une externalité négative en égalisant coût marginal social et privé.",
          "Classiques/Néoclassiques : neutralité monétaire à long terme ; Keynésiens : rigidités et rôle de la demande effective."
        ],
        workedExample: "Si le coût marginal privé est Cm_p = 2Q et le dommage marginal externe est Dm = Q, alors Cm_s = 3Q. Une taxe unitaire t = Q au point optimal corrige l'inefficience.",
        exercises: [
          {
            q: "Explique pourquoi l'assurance santé sans contrôle subit l'aléa moral et propose un mécanisme correcteur.",
            hint: "Comportement après signature du contrat.",
            solution: "L'assuré peut réduire sa prudence car il ne supporte pas le coût total du sinistre. Correctifs : franchise, ticket modérateur, bonus-malus."
          }
        ]
      }
    ]
  },
  {
    id: "micro",
    title: "Microéconomie",
    badge: "Théorie & Calcul",
    overview: "Équilibre partiel, élasticités, optimisation du consommateur (Lagrangian, Slutsky), producteur, coûts et structures de marché.",
    chapters: [
      {
        title: "Chapitre 1 : Marché, surplus et taxes",
        deepExplanation: "L'équilibre concurrentiel maximise le surplus total (Surplus consommateur + Surplus producteur). L'introduction d'une taxe unitaire crée un coin fiscal entre prix payé par l'acheteur et prix reçu par le vendeur, générant une perte sèche.",
        rules: [
          "SC = ∫_0^{Q*} (P_d(q) - P*) dq ; SP = ∫_0^{Q*} (P* - P_o(q)) dq.",
          "Répartition de la taxe : le côté le moins élastique supporte la plus grande part."
        ],
        workedExample: "Qd = 100 - 2P, Qo = 20 + 2P ⇒ P*=20, Q*=60. Prix max demande = 50 ⇒ SC = 0,5×(50-20)×60 = 900. Prix min offre = 10 ⇒ SP = 0,5×(20-10)×60 = 300.",
        exercises: [
          {
            q: "Avec Qd = 120 - P et Qo = P, calcule l'équilibre initial puis l'impact d'une taxe t = 10 payée par les producteurs.",
            hint: "Nouvelle offre : P_vendeur = P_acheteur - 10 ⇒ Qo = P - 10.",
            solution: "Initial : P*=60, Q*=60. Avec taxe : 120 - P = P - 10 ⇒ P_acheteur = 65, P_vendeur = 55, Q = 55. Recette fiscale = 550."
          }
        ]
      },
      {
        title: "Chapitre 2 : Élasticités et recette totale",
        deepExplanation: "L'élasticité-prix relie variation relative de la demande et du prix. Elle gouverne la stratégie tarifaire : si |Ep| < 1, hausser P augmente la recette ; si |Ep| > 1, hausser P fait chuter la recette.",
        rules: [
          "RT = P · Q(P) ⇒ dRT/dP = Q · (1 + Ep) où Ep = (dQ/dP)·(P/Q) ≤ 0.",
          "Élasticité-revenu : Ey > 0 bien normal (Ey > 1 supérieur), Ey < 0 bien inférieur."
        ],
        workedExample: "Pour Q(P) = 200 - 4P à P=20 ⇒ Q=120, Ep = (-4)×(20/120) = -0,67 (inélastique).",
        exercises: [
          {
            q: "Pour Q(P) = 300 / P², calcule l'élasticité-prix constante et vérifie l'évolution de RT.",
            hint: "Passe au logarithme : ln Q = ln 300 - 2 ln P.",
            solution: "Ep = -2 (demande élastique). RT = 300/P décroît quand P augmente."
          }
        ]
      },
      {
        title: "Chapitre 3 : Consommateur, Lagrangien et effets revenu/substitution",
        deepExplanation: "Le programme primal max U(x,y) s.c. Px·x + Py·y = R se résout par le Lagrangien. La variation totale de la demande suite à une hausse de Px se décompose en effet de substitution et effet revenu.",
        rules: [
          "Condition du premier ordre : Um_x / P_x = Um_y / P_y = λ.",
          "Équation de Slutsky : Δx = Δx_s + Δx_r."
        ],
        workedExample: "U(x,y) = x·y, R=100, Px=5, Py=5 ⇒ x*=10, y*=10.",
        exercises: [
          {
            q: "Maximise U(x,y) = x^{0,5}·y^{0,5} sous 2x + 4y = 160. Trouve x*, y* et U*.",
            hint: "Partage Cobb-Douglas : dépense égale sur chaque bien (50/50).",
            solution: "2x = 80 ⇒ x* = 40 ; 4y = 80 ⇒ y* = 20 ; U* = √(40×20) = 20√2."
          }
        ]
      },
      {
        title: "Chapitre 4 : Producteur, rendements et concurrence imparfaite",
        deepExplanation: "À court terme, la loi des rendements marginaux décroissants explique la forme en U de Cm et CMV. En monopole, le producteur fixe Q tel que Rm = Cm, puis lit P sur la courbe de demande.",
        rules: [
          "Indice de Lerner : L = (P - Cm) / P = -1 / Ep.",
          "Minimum de CM : Cm = CM ; minimum de CMV : Cm = CMV."
        ],
        workedExample: "Si P(Q) = 100 - 2Q, alors RT = 100Q - 2Q² et Rm = 100 - 4Q.",
        exercises: [
          {
            q: "Un monopole a CT(Q) = 20Q + Q² et fait face à P(Q) = 140 - Q. Détermine Q*, P* et le profit.",
            hint: "Rm = 140 - 2Q ; Cm = 20 + 2Q.",
            solution: "140 - 2Q = 20 + 2Q ⇒ 4Q = 120 ⇒ Q* = 30, P* = 110. Profit = 110×30 - (600 + 900) = 1 800."
          }
        ]
      }
    ]
  },
  {
    id: "eco-entreprise",
    title: "Économie d'Entreprise",
    badge: "Stratégie & Gestion",
    overview: "Théories de la firme, partage de la valeur ajoutée, structures, croissance, diagnostic stratégique et pilotage.",
    chapters: [
      {
        title: "Chapitre 1 : Théories de la firme et répartition de la VA",
        deepExplanation: "L'économie des coûts de transaction explique l'existence de l'entreprise : internaliser des transactions coûteuses sur le marché. La VA est ensuite partagée entre salariés, État, prêteurs et actionnaires.",
        rules: [
          "VA = Production de l'exercice - Consommations intermédiaires.",
          "EBE ≈ VA + Subventions d'exploitation - Impôts/taxes - Charges de personnel."
        ],
        workedExample: "Production = 1 000, CI = 400, Salaires = 320, Impôts liés à la prod = 30 ⇒ VA = 600, EBE = 250.",
        exercises: [
          {
            q: "Calcule le taux de marge (EBE/VA) si VA = 800 et Charges de personnel = 480 (impôts négligeables).",
            hint: "EBE ≈ VA - Charges de personnel.",
            solution: "EBE = 320 ⇒ Taux de marge = 320 / 800 = 40%."
          }
        ]
      },
      {
        title: "Chapitre 2 : Structures, coordination et gouvernance",
        deepExplanation: "La structure doit s'aligner sur la contingence (taille, technologie, environnement). La gouvernance encadre les divergences d'intérêts entre dirigeants et actionnaires.",
        rules: [
          "Problème principal-agent : asymétrie d'information ⇒ coûts d'agence.",
          "Mécanismes : conseil d'administration, audit, incitations, marché financier."
        ],
        workedExample: "Une startup tech privilégie une structure agile/projet ; une banque régulée impose des contrôles hiérarchiques stricts.",
        exercises: [
          {
            q: "Cite deux leviers pour réduire l'aléa moral d'un directeur général.",
            hint: "Alignement des intérêts et contrôle.",
            solution: "Rémunération variable indexée sur la performance durable et contrôle indépendant par un comité d'audit."
          }
        ]
      },
      {
        title: "Chapitre 3 : Croissance, veille et stratégie concurrentielle",
        deepExplanation: "La stratégie combine analyse externe (PESTEL, 5 forces de Porter) et interne (chaîne de valeur, VRIO). Les modes de croissance répondent à des contraintes de temps, de capital et de risque.",
        rules: [
          "Matrice BCG : Vedettes, Vaches à lait, Dilemmes, Poids morts.",
          "Économies de gamme : produire A et B ensemble coûte moins cher que séparément."
        ],
        workedExample: "Une alliance R&D entre deux constructeurs partage le coût d'une batterie sans fusion complète.",
        exercises: [
          {
            q: "Quelle stratégie de Porter choisir face à des produits très standardisés sans différenciation perçue ?",
            hint: "Coût ou différenciation.",
            solution: "Domination par les coûts (volumes, automatisation, pouvoir de négociation fournisseurs)."
          }
        ]
      }
    ]
  },
  {
    id: "droit-eco",
    title: "Droit Économique",
    badge: "Normes & Marché",
    overview: "Sources du droit, preuve, personnalité juridique, droit commercial, contrats, responsabilité et régulation de la concurrence.",
    chapters: [
      {
        title: "Chapitre 1 : Sources, preuve et conflits de lois",
        deepExplanation: "Le droit économique articule droit interne et normes internationales. En cas de litige, la charge de la preuve pèse sur le demandeur, avec liberté de la preuve en matière commerciale.",
        rules: [
          "Actori incumbit probatio : la preuve incombe à celui qui réclame.",
          "Principe de non-rétroactivité de la loi nouvelle (sauf exceptions légales)."
        ],
        workedExample: "Entre deux commerçants, un bon de livraison signé et une facture concordante suffisent souvent à prouver la créance.",
        exercises: [
          {
            q: "Pourquoi le régime de preuve est-il plus souple entre commerçants qu'entre simples particuliers ?",
            hint: "Rapidité et sécurité des transactions.",
            solution: "La vie des affaires exige rapidité et fluidité ; la loi admet donc la preuve par tous moyens entre commerçants."
          }
        ]
      },
      {
        title: "Chapitre 2 : Entreprise individuelle, sociétés et fonds de commerce",
        deepExplanation: "Le fonds de commerce est un bien meuble incorporel composé de la clientèle (élément essentiel), du nom commercial, de l'enseigne, du droit au bail et des matériels.",
        rules: [
          "EI : confusion des patrimoines (sauf régimes protecteurs) ; SARL/SA : responsabilité limitée aux apports.",
          "Publicité légale : immatriculation au Registre du Commerce (RC)."
        ],
        workedExample: "Dans une SARL au capital de 100 000 DH, un associé ayant apporté 30 000 DH ne perd en principe que son apport en cas de liquidation.",
        exercises: [
          {
            q: "Un fonds de commerce peut-il exister juridiquement sans clientèle ?",
            hint: "Élément constitutif indispensable.",
            solution: "Non, la clientèle est l'élément essentiel sans lequel il n'y a pas de fonds de commerce."
          }
        ]
      },
      {
        title: "Chapitre 3 : Obligations contractuelles, responsabilité et concurrence",
        deepExplanation: "L'inexécution d'un contrat engage la responsabilité contractuelle. En dehors de tout contrat, s'applique la responsabilité délictuelle. Le droit de la concurrence sanctionne ententes et abus.",
        rules: [
          "Force majeure : événement imprévisible, irrésistible et extérieur.",
          "Concurrence déloyale : dénigrement, imitation/confusion, parasitisme, désorganisation."
        ],
        workedExample: "Copier l'identité visuelle d'un concurrent pour capter sa clientèle sans concurrence frontale relève du parasitisme.",
        exercises: [
          {
            q: "Distingue rupture abusive de pourparlers et inexécution contractuelle.",
            hint: "Avant vs après la formation du contrat.",
            solution: "La rupture abusive intervient avant la conclusion du contrat ; l'inexécution porte sur un contrat déjà formé."
          }
        ]
      }
    ]
  },
  {
    id: "maths",
    title: "Mathématiques",
    badge: "Analyse & Algèbre",
    overview: "Étude complète de fonctions, optimisation sous contrainte, suites financières et calcul matriciel.",
    chapters: [
      {
        title: "Chapitre 1 : Fonctions, convexité et optimisation",
        deepExplanation: "En économie, la convexité garantit que les conditions du premier ordre caractérisent un optimum global. La dérivée seconde précise la concavité ou convexité.",
        rules: [
          "Point d'inflexion : f'' s'annule en changeant de signe.",
          "Développement limité d'ordre 1 : f(x+h) ≈ f(x) + h·f'(x)."
        ],
        workedExample: "Pour C(q) = q³ - 12q² + 60q, C'(q) = 3q² - 24q + 60 ; C''(q) = 6q - 24 = 0 ⇒ q = 4 (inflexion).",
        exercises: [
          {
            q: "Étudie les variations et extrema de π(q) = -2q² + 40q - 150.",
            hint: "π'(q) = -4q + 40 = 0.",
            solution: "Maximum en q = 10 avec π(10) = 50. Croissante sur ]-∞,10[, décroissante sur ]10,+∞[."
          }
        ]
      },
      {
        title: "Chapitre 2 : Suites, actualisation et valeur actuelle nette",
        deepExplanation: "L'actualisation ramène des flux futurs à aujourd'hui au taux i. Une suite récurrente linéaire permet d'analyser l'amortissement ou l'épargne.",
        rules: [
          "Valeur actuelle d'un flux F à l'instant t : VA = F / (1 + i)^t.",
          "VAN = -I_0 + Σ_{t=1}^n CF_t / (1 + i)^t."
        ],
        workedExample: "Recevoir 110 dans 1 an à i=10% vaut VA = 110 / 1,1 = 100 aujourd'hui.",
        exercises: [
          {
            q: "Un projet coûte I_0 = 1 000 et rapporte CF_1 = 600, CF_2 = 600. Calcule la VAN à i = 10%.",
            hint: "VAN = -1000 + 600/1,1 + 600/1,21.",
            solution: "VAN ≈ +41,32 (> 0, projet rentable)."
          }
        ]
      },
      {
        title: "Chapitre 3 : Matrices, déterminants et Cramer",
        deepExplanation: "Les matrices formalisent les systèmes linéaires économiques. Le déterminant indique l'existence et l'unicité de la solution.",
        rules: [
          "det(A·B) = det(A)·det(B) ; (A·B)^T = B^T·A^T.",
          "Règle de Cramer : x_i = det(A_i) / det(A) si det(A) ≠ 0."
        ],
        workedExample: "Système 3x+2y=12, x+y=5 ⇒ det = 1 ; x = 2, y = 3.",
        exercises: [
          {
            q: "Calcule le déterminant de M = [[1, 2, 0], [0, 3, 1], [2, 0, 1]].",
            hint: "Développe selon la première ligne.",
            solution: "det(M) = 7."
          }
        ]
      }
    ]
  },
  {
    id: "mtu",
    title: "MTU (Méthode de Travail Universitaire)",
    badge: "Méthode & Rédaction",
    overview: "Architecture du travail académique, esprit critique, traitement des données, dissertation structurée et prise de parole.",
    chapters: [
      {
        title: "Chapitre 1 : Ingénierie de la révision et mémorisation active",
        deepExplanation: "La relecture passive échoue à long terme. L'apprentissage actif combine rappel sans notes, entrelacement des matières et planification réaliste.",
        rules: [
          "Technique Feynman : expliquer simplement et repérer les lacunes.",
          "Règle du 80/20 : prioriser les concepts à fort poids d'examen."
        ],
        workedExample: "Rédige le plan d'un chapitre en 5 min puis teste-toi sur 3 cas pratiques.",
        exercises: [
          {
            q: "Construis un plan de révision sur 7 jours avant un examen combinant Microéconomie et Comptabilité.",
            hint: "Alterne théorie et calcul chaque jour.",
            solution: "J1-J2 : Micro ; J3-J4 : Compta ; J5 : mixte ; J6 : annales ; J7 : corrections."
          }
        ]
      },
      {
        title: "Chapitre 2 : Recherche bibliographique et rigueur scientifique",
        deepExplanation: "La crédibilité universitaire repose sur la traçabilité des arguments : distinguer faits, hypothèses, modèles et opinions.",
        rules: [
          "Vérifier auteur, date, méthode et source institutionnelle.",
          "Éviter le plagiat : reformuler et citer correctement."
        ],
        workedExample: "Comparer un taux de chômage sans préciser la définition fausse l'analyse.",
        exercises: [
          {
            q: "Quels éléments vérifier en priorité sur un rapport statistique ?",
            hint: "Source, date, périmètre, méthode.",
            solution: "L'organisme, la période, le champ géographique et la définition de l'indicateur."
          }
        ]
      },
      {
        title: "Chapitre 3 : Dissertation, problématisation et soutenance",
        deepExplanation: "Une bonne dissertation construit une démonstration répondant à une tension réelle avec introduction, parties équilibrées et conclusion.",
        rules: [
          "Problématique = question précise révélant un paradoxe ou un arbitrage.",
          "Équilibre : parties de poids comparable avec transitions claires."
        ],
        workedExample: "Sujet : 'La croissance suffit-elle au développement ?' ⇒ I. Croissance ; II. Limites sociales et écologiques.",
        exercises: [
          {
            q: "Reformule 'L'inflation est-elle toujours nuisible ?' en problématique.",
            hint: "Mets en tension coûts et effets éventuels.",
            solution: "Si une forte inflation érode le pouvoir d'achat, une faible inflation peut-elle accompagner l'ajustement des prix ?"
          }
        ]
      }
    ]
  },
  {
    id: "compta",
    title: "Comptabilité Générale",
    badge: "Technique & Tableaux",
    overview: "Principes comptables, bilan, CPC, journal, grand livre, balance, TVA, escomptes et tableaux de référence.",
    chapters: [
      {
        title: "Chapitre 1 : Principes comptables et architecture du Bilan",
        deepExplanation: "Le bilan classe les emplois par liquidité croissante et les ressources par exigibilité croissante. L'égalité Actif = Passif est permanente.",
        rules: [
          "Principe de prudence : charges probables comptabilisées, produits latents non.",
          "FRF = Financement permanent - Actif immobilisé."
        ],
        workedExample: "Apport en capital de 200 000 DH en banque ⇒ Banque (+200 000) / Capital (+200 000).",
        exercises: [
          {
            q: "Calcule le FRF si Financement permanent = 500 000 et Actif immobilisé = 420 000.",
            hint: "FRF = Financement permanent - Actif immobilisé.",
            solution: "FRF = +80 000 DH."
          }
        ]
      },
      {
        title: "Chapitre 2 : Journal, partie double, CPC et balance",
        deepExplanation: "Le journal enregistre chronologiquement en partie double. Le CPC regroupe exploitation, financier et non courant. La balance vérifie l'égalité des soldes.",
        rules: [
          "Actif & Charges : + au Débit, - au Crédit.",
          "Passif & Produits : + au Crédit, - au Débit."
        ],
        workedExample: "Achat à crédit HT 20 000, TVA 20% ⇒ Débit 6111 (20 000), Débit 34552 (4 000), Crédit 4411 (24 000).",
        exercises: [
          {
            q: "Si REX = 100 000, RF = -10 000, RNC = 0, IS = 20 000 : calcule RC et RN.",
            hint: "RC = REX + RF ; RN = RC + RNC - IS.",
            solution: "RC = 90 000 ; RN = 70 000."
          }
        ]
      },
      {
        title: "Chapitre 3 : Facturation, réductions et déclaration TVA",
        deepExplanation: "Les remises commerciales se calculent en cascade sur le HT ; l'escompte est financier ; la TVA due est la différence entre TVA facturée et récupérable.",
        rules: [
          "Net commercial → Net financier → TVA → Net à payer TTC.",
          "TVA due = TVA facturée - TVA récupérable (si > 0)."
        ],
        workedExample: "Brut 80 000, remises 5% et 10%, escompte 1%, TVA 20% ⇒ NF = 67 716, TVA = 13 543,20.",
        exercises: [
          {
            q: "TVA facturée = 34 000, TVA récupérable = 26 500 : calcule la TVA due.",
            hint: "TVA facturée - TVA récupérable.",
            solution: "TVA due = 7 500 DH."
          }
        ]
      }
    ]
  }
];

window.COMPTA_TABLES = {
  bilan: {
    title: "Tableau 1 : Bilan Comptable",
    headers: ["ACTIF (Emplois)", "Montant", "PASSIF (Ressources)", "Montant"],
    rows: [
      ["Actif immobilisé (21/22/23)", "420 000", "Financement permanent (11/14)", "500 000"],
      ["Actif circulant HT (31/34)", "110 000", "Passif circulant HT (44)", "90 000"],
      ["Trésorerie-Actif (51)", "70 000", "Trésorerie-Passif (55)", "10 000"],
      ["Total Actif", "600 000", "Total Passif", "600 000"]
    ]
  },
  cpc: {
    title: "Tableau 2 : CPC (Compte de Produits et Charges)",
    headers: ["Rubriques", "Formule / Logique", "Exemple", "Sens"],
    rows: [
      ["Produits d'exploitation (71)", "Ventes + variations stocks", "600 000", "+"],
      ["Charges d'exploitation (61)", "Achats + salaires + dotations", "500 000", "-"],
      ["Résultat d'exploitation", "Produits exp. - Charges exp.", "+100 000", "REX"],
      ["Résultat financier", "Produits fin. - Charges fin.", "-10 000", "RF"],
      ["Résultat courant", "REX + RF", "+90 000", "RC"],
      ["Résultat non courant", "Produits NC - Charges NC", "0", "RNC"],
      ["Résultat net (après IS)", "RC + RNC - Impôt (IS)", "+70 000", "RN"]
    ]
  },
  journal: {
    title: "Tableau 3 : Journal (Achat à crédit TVA 20%)",
    headers: ["N° Compte", "Intitulé", "Débit", "Crédit"],
    rows: [
      ["6111", "Achats de marchandises", "20 000", "—"],
      ["34552", "État, TVA récupérable sur charges", "4 000", "—"],
      ["4411", "Fournisseurs", "—", "24 000"],
      ["Total", "Équilibre Débit = Crédit", "24 000", "24 000"]
    ]
  },
  facture: {
    title: "Tableau 4 : Cascade de Facturation",
    headers: ["Ligne", "Règle", "Montant"],
    rows: [
      ["Brut HT", "Prix × Quantité", "80 000,00"],
      ["Remise 1 (5%)", "-5% sur Brut", "-4 000,00"],
      ["Remise 2 (10%)", "-10% sur NC1", "-7 600,00"],
      ["Escompte (1%)", "Réduction financière", "-684,00"],
      ["Net financier HT", "Après remises et escompte", "67 716,00"],
      ["TVA (20%)", "NF × 0,20", "13 543,20"],
      ["Net à payer TTC", "NF + TVA", "81 259,20"]
    ]
  },
  grandLivre: {
    title: "Tableau 5 : Grand Livre (Comptes en T — Exemple 5141 Banque)",
    headers: ["Débit 5141", "Montant", "Crédit 5141", "Montant"],
    rows: [
      ["Apport capital", "200 000", "Achat matériel", "45 000"],
      ["Encaissement client", "30 000", "Règlement fournisseur", "25 000"],
      ["Solde débiteur (SD)", "160 000", "Total cumulé", "230 000"]
    ]
  },
  balance: {
    title: "Tableau 6 : Balance (Synthèse)",
    headers: ["Compte", "Total Débit", "Total Crédit", "Solde"],
    rows: [
      ["6111 Achats", "20 000", "0", "SD 20 000"],
      ["34552 TVA récup.", "4 000", "0", "SD 4 000"],
      ["4411 Fournisseurs", "0", "24 000", "SC 24 000"],
      ["Total général", "24 000", "24 000", "Équilibrée"]
    ]
  }
};
