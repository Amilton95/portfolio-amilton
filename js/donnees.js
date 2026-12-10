/* ==========================================================================
   DONNÉES DU PORTFOLIO
   --------------------------------------------------------------------------
   Tout le contenu se modifie ici. Le HTML et le CSS n’ont pas à être touchés
   pour ajouter un projet, une fiche de veille ou une certification.

   Un texte entre crochets « [À compléter : …] » est un emplacement à remplir.
   Il apparaît en violet pointillé sur le site. Pour les retrouver tous :
   grep -rn "À compléter" .   (depuis le dossier du site)
   ========================================================================== */


/* ---------- Identité et contact ---------- */
const IDENTITE = {
  prenom: 'Amil',
  nom: 'Bouali',
  nomComplet: 'Amil Bouali',
  email: 'boualiamil27@gmail.com',
  linkedin: 'https://www.linkedin.com/in/amil-bouali-9b66612a4',
  github: 'https://github.com/Amilton95',
  // Identifiant du formulaire Formspree, de la forme « xabcdefg ». Voir README.md.
  formspreeId: '[À compléter : identifiant Formspree]',
};


/* ---------- Aperçu de la page d’accueil ---------- */
const APERCU = [
  {
    titre: 'Support et services informatiques',
    texte: 'Gestion de parc avec GLPI, tickets et mise à disposition de services sous Active Directory et GPO.',
  },
  {
    titre: 'Réseaux et infrastructure',
    texte: 'Plan d’adressage, VLAN, routage, DHCP et DNS sur des équipements Cisco.',
  },
  {
    titre: 'Conception et développement',
    texte: 'Applications PHP et JavaScript : Ticket’Tournelle, application JO 2028, algorithmes du DOM.',
  },
  {
    titre: 'Veille et méthodes',
    texte: 'Veille sur le Model Context Protocol, Git et travail en mode projet.',
  },
];


/* ---------- Référentiel SLAM (intitulés utilisés dans les projets) ----------
   Vérifie ces intitulés sur le référentiel officiel du BTS SIO avant publication.
   Les projets référencent ces textes : modifie-les ici seulement. */
const COMPETENCE = {
  patrimoine: 'Gérer le patrimoine informatique',
  incidents: 'Répondre aux incidents et aux demandes d’assistance et d’évolution',
  presenceEnLigne: 'Développer la présence en ligne de l’organisation',
  modeProjet: 'Travailler en mode projet',
  service: 'Mettre à disposition des utilisateurs un service informatique',
  developpementPro: 'Organiser son développement professionnel',
  concevoir: 'Concevoir et développer une solution applicative',
  maintenance: 'Assurer la maintenance corrective ou évolutive d’une solution applicative',
  donnees: 'Gérer les données',
  rgpd: 'Protéger les données à caractère personnel',
  equipements: 'Sécuriser les équipements et les usages des utilisateurs',
  cyberDonnees: 'Garantir les données face aux cyberattaques',
  cyberApplicative: 'Assurer la cybersécurité d’une solution applicative et de son développement',
};

const REFERENTIEL = [
  {
    titre: 'Bloc 1, support et mise à disposition de services informatiques',
    items: [
      COMPETENCE.patrimoine,
      COMPETENCE.incidents,
      COMPETENCE.presenceEnLigne,
      COMPETENCE.modeProjet,
      COMPETENCE.service,
      COMPETENCE.developpementPro,
    ],
  },
  {
    titre: 'Bloc 2, conception et développement d’applications',
    items: [COMPETENCE.concevoir, COMPETENCE.maintenance, COMPETENCE.donnees],
  },
  {
    titre: 'Bloc 3, cybersécurité des services informatiques',
    items: [
      COMPETENCE.rgpd,
      COMPETENCE.equipements,
      COMPETENCE.cyberDonnees,
      COMPETENCE.cyberApplicative,
    ],
  },
];


/* ---------- Projets ----------
   categorie : « Infrastructure », « Support » ou « Développement ».
   objectifs : sujet d’origine ; laisse [] si le projet n’en a pas.
   realisations : ce qui a été fait. À vérifier ligne par ligne avant publication.
   captures : chemin d’une image (ex. 'assets/img/mallet-ad.png') ou texte à compléter.
   competences : intitulés exacts de COMPETENCE. Ils alimentent le tableau E5. */
const PROJETS = [
  {
    id: 'mallet',
    categorie: 'Infrastructure',
    court: 'Mallet',
    titre: 'Refonte de l’infrastructure de la Fondation Mallet',
    periode: 'Du 10/09/25 au 27/11/25',
    resume: 'Mise en place d’un domaine Active Directory sous Windows Server 2025, dans une machine virtuelle VMware, avec DHCP, DNS et stratégies de groupe.',
    contexte: 'Après le départ de son prestataire, la Fondation Mallet internalise son informatique. Le serveur de fichiers tourne sous Windows Server 2012 R2, non maintenu. Les lecteurs réseau sont configurés poste par poste et les imprimantes sont branchées en USB.',
    objectifs: [
      'Réaliser un audit complet de l’existant et le présenter au directeur',
      'Installer Windows Server 2025 avec le rôle AD DS et créer le contrôleur de domaine',
      'Créer les unités d’organisation, les groupes et les utilisateurs par service',
      'Intégrer un poste Windows 11 Pro au domaine et le tester avec les utilisateurs',
      'Créer les lecteurs réseau par service avec des GPO, en protégeant les données médicales',
      'Déployer une imprimante par service avec un serveur d’impression et des GPO',
      'Installer Nextcloud sur Debian 12 et le relier à l’annuaire par LDAP',
    ],
    technologies: ['VMware Workstation Pro', 'Windows Server 2025', 'AD DS', 'DHCP', 'DNS', 'GPO'],
    role: '[À compléter : ton rôle dans le projet]',
    realisations: [
      'Installation et configuration d’une machine virtuelle sous VMware Workstation Pro',
      'Installation et configuration de Windows Server 2025 : AD DS, DHCP, DNS',
      'Mise en place des stratégies de groupe (GPO)',
      'Gestion des utilisateurs et des groupes : unités d’organisation (OU) et modèle AGDLP',
      'Intégration d’un client Windows au domaine',
    ],
    competences: [COMPETENCE.patrimoine, COMPETENCE.modeProjet],
    captures: ['[À compléter : capture de l’arborescence Active Directory]'],
    demo: '[À compléter : lien de démonstration, ou « Non applicable »]',
    depot: '[À compléter : lien vers la documentation ou le dépôt]',
  },
  {
    id: 'madsi',
    categorie: 'Infrastructure',
    court: 'Réseau JET ENGINE',
    titre: 'Interconnexion sécurisée de trois sites pour JET ENGINE',
    periode: 'Du 08/12/25 au 03/01/26',
    resume: 'Conception et déploiement d’un réseau segmenté par VLAN entre Paris, Saclay et Toulouse, avec routage entre les sites.',
    contexte: 'L’ESN Safe Network est mandatée par JET ENGINE, fabricant de réacteurs d’avion, pour interconnecter son siège à Paris, son usine de Saclay et sa filiale de Toulouse, en respectant un cahier des charges précis.',
    objectifs: [
      'Créer un LAN par site, segmenté en VLAN',
      'Configurer les routeurs, les switchs et les postes',
      'Mettre en place un DHCP par VLAN et un DNS',
      'Relier les trois sites et configurer le routage',
      'Tester les liaisons et rédiger le cahier de recette',
      'Produire le schéma, le plan d’adressage, la liste des commandes et le rapport technique',
    ],
    technologies: ['Cisco Packet Tracer', 'GNS3', 'VLAN', 'OSPF / RIPv2', 'DHCP'],
    role: '[À compléter : ton rôle dans la conception et le déploiement]',
    realisations: [
      'Création des trois LAN, avec trois VLAN par site (ingénieurs, techniciens ou laboratoire, administration ou invités)',
      'Plan d’adressage par VLAN, un serveur DHCP par VLAN, DNS 8.8.8.8',
      'Raccordement des routeurs par liaisons série en /30 (10.1.1.0, 10.1.1.4 et 10.1.1.8)',
      'Configuration du routage dynamique entre les sites (OSPF ou RIPv2)',
      'Tests de connectivité inter-sites (tableau de ping OK / KO) et cahier de recette',
    ],
    competences: [COMPETENCE.incidents, COMPETENCE.modeProjet, COMPETENCE.service],
    captures: ['[À compléter : capture du schéma réseau]'],
    demo: '[À compléter : fichier Packet Tracer ou GNS3, ou « Non applicable »]',
    depot: '[À compléter : lien vers le rapport technique]',
  },
  {
    id: 'glpi',
    categorie: 'Support',
    court: 'GLPI Versailles',
    titre: 'Déploiement de GLPI à la mairie de Versailles',
    periode: 'Du 11/03/26 au 06/05/26',
    resume: 'Installation de GLPI sur Debian 13 pour centraliser le parc et les tickets, en remplacement de l’assistance par téléphone et messagerie.',
    contexte: 'La DSI de la mairie traite les demandes par téléphone et messagerie, sans traçabilité ni inventaire. Les incidents ne sont ni priorisés ni mesurables. La ville retient GLPI, une solution open source, pour centraliser les demandes et suivre le parc.',
    objectifs: [
      'Installer GLPI sur une machine virtuelle Debian 13 (Trixie)',
      'Réaliser l’inventaire initial du parc, à la main puis automatiquement',
      'Mettre en place la gestion des demandes d’intervention',
      'Former les agents encadrants, puis l’ensemble des agents',
      'Rédiger le rapport technique d’installation (PDF)',
    ],
    technologies: ['GLPI', 'Debian 13', 'Apache', 'MariaDB', 'PHP'],
    role: '[À compléter : ton rôle dans le déploiement]',
    realisations: [
      'Installation d’une machine virtuelle Debian 13 et d’une pile LAMP, puis de GLPI',
      'Inventaire initial du parc : postes, serveurs, imprimantes et logiciels',
      'Paramétrage du helpdesk : catégories, SLA avec délais de prise en charge (TTO) et de résolution (TTR), niveaux d’escalade',
      'Formation des agents encadrants à la création et au suivi des tickets',
    ],
    competences: [COMPETENCE.patrimoine, COMPETENCE.incidents, COMPETENCE.service],
    captures: ['[À compléter : capture de l’interface GLPI]'],
    demo: '[À compléter : lien de démonstration, ou « Non applicable »]',
    depot: '[À compléter : lien vers le rapport technique]',
  },
  {
    id: 'glpi-ad',
    categorie: 'Support',
    court: 'Inventaire et LDAP',
    titre: 'Inventaire automatique et liaison LDAP pour GLPI',
    periode: 'Missions 6 et 7, du 11/03/26 au 06/05/26',
    resume: 'Automatiser l’inventaire des postes avec l’agent GLPI, puis relier GLPI à l’Active Directory pour une connexion avec les identifiants Windows.',
    contexte: 'Saisir l’inventaire à la main n’est pas viable à l’échelle de la mairie. Les collaborateurs doivent aussi retenir deux mots de passe, un pour leur session Windows et un pour GLPI.',
    objectifs: [
      'Configurer l’agent GLPI côté serveur',
      'Déployer l’agent sur un poste client Windows ou Linux',
      'Vérifier la remontée des postes dans GLPI',
      'Configurer la liaison LDAP vers l’Active Directory et tester la connexion',
      'Exploiter les données remontées pour produire un rapport de parc',
    ],
    technologies: ['GLPI', 'Agent GLPI', 'LDAP', 'Active Directory'],
    role: '[À compléter : ton rôle et les postes sur lesquels tu as déployé l’agent]',
    realisations: [
      'Déploiement de l’agent GLPI pour l’inventaire automatique du parc',
      'Rapport de parc produit à partir des données remontées',
      'Liaison LDAP entre GLPI et l’Active Directory, pour la connexion avec les identifiants Windows',
    ],
    competences: [COMPETENCE.patrimoine, COMPETENCE.service],
    captures: ['[À compléter : capture d’un poste remonté dans GLPI]'],
    demo: '[À compléter : lien de démonstration, ou « Non applicable »]',
    depot: '[À compléter : lien vers la documentation]',
  },
  {
    id: 'ticket',
    categorie: 'Développement',
    court: 'Ticket’Tournelle',
    titre: 'Ticket’Tournelle : portail de gestion des incidents du lycée',
    periode: 'Du 18/03/26 au 04/12/26',
    resume: 'Portail de déclaration et de suivi des incidents informatiques du lycée : tickets, file d’attente des techniciens et statistiques pour la direction.',
    contexte: 'Le lycée des métiers La Tournelle a besoin d’un portail unique pour déclarer les incidents informatiques et suivre leur traitement, de la déclaration par un enseignant jusqu’à la résolution par un technicien. Projet mené en atelier de professionnalisation, en deuxième année.',
    objectifs: [],
    technologies: ['PHP 8.2', 'MVC maison, sans framework', 'MySQL 8.0', 'PDO', 'JavaScript', 'Apache', 'Ubuntu Server 22.04'],
    role: '[À compléter : ton rôle dans le projet]',
    realisations: [
      'Architecture MVC en PHP 8.2 sans framework : contrôleur frontal, routeur, contrôleurs, modèles et vues',
      'Base MySQL 8.0 accédée par PDO, avec un compte applicatif limité au strict nécessaire',
      'Cinq rôles (utilisateur, direction, technicien, administrateur, superadministrateur) vérifiés côté serveur',
      'Cycle de vie des tickets : déclaration, pièces jointes, commentaires, prise en charge, escalade par niveau, clôture et réouverture',
      'Sécurité : jetons CSRF, limitation des tentatives de connexion, lien de réinitialisation à usage unique, journal d’audit',
      'RGPD : durées de conservation et purge automatique des données',
      'Interface bilingue français et anglais, notifications par e-mail et tableau de bord statistique',
      'Déploiement sur Ubuntu Server 22.04 avec Apache, tâches planifiées et sauvegardes',
    ],
    competences: [
      COMPETENCE.patrimoine,
      COMPETENCE.incidents,
      COMPETENCE.modeProjet,
      COMPETENCE.service,
      COMPETENCE.concevoir,
      COMPETENCE.donnees,
      COMPETENCE.cyberApplicative,
    ],
    captures: ['[À compléter : capture du tableau de bord]'],
    demo: '[À compléter : lien de démonstration]',
    depot: '[À compléter : lien vers le dépôt GitHub]',
  },
  {
    id: 'jo',
    categorie: 'Développement',
    court: 'Application JO 2028',
    titre: 'Application JO 2028, épreuve E6',
    periode: 'Du 28/09/26 au 15/10/26',
    resume: 'Site des Jeux olympiques de Los Angeles 2028 : consultation des sports, du calendrier et des résultats, et espace administrateur pour gérer les données.',
    contexte: 'Application web réalisée pour l’épreuve E6 : présenter les Jeux olympiques de Los Angeles 2028 au public, et permettre à un administrateur de tenir les informations à jour.',
    objectifs: [],
    technologies: ['PHP', 'PDO', 'MySQL', 'HTML et CSS', 'PHPUnit', 'Mocodo'],
    role: '[À compléter : ton rôle dans le projet]',
    realisations: [
      'Modélisation de la base de données avec Mocodo : athlètes, pays, genres, sports, lieux, épreuves et résultats',
      'Partie publique : liste des sports, calendrier des épreuves et résultats',
      'Espace administrateur protégé par connexion : ajout, modification et suppression de chaque type de donnée',
      'Sécurité : requêtes préparées PDO, mots de passe hachés, jeton CSRF, échappement des affichages',
      'Tests automatisés avec PHPUnit : authentification, catalogue, gestion des lieux et des administrateurs, sécurité',
      'Mise en page adaptée à l’ordinateur et au mobile',
    ],
    competences: [COMPETENCE.presenceEnLigne, COMPETENCE.modeProjet, COMPETENCE.service, COMPETENCE.concevoir, COMPETENCE.donnees],
    captures: ['[À compléter : capture de la page du calendrier]'],
    demo: '[À compléter : lien de démonstration]',
    depot: '[À compléter : lien vers le dépôt GitHub]',
  },
  {
    id: 'dom',
    categorie: 'Développement',
    court: 'Mission DOM',
    titre: 'Mission DOM : quatre algorithmes en JavaScript',
    periode: 'Du 15/02/26 au 20/02/26',
    resume: 'Quatre petites applications qui lisent la saisie de l’utilisateur, la traitent et affichent le résultat dans la page grâce au DOM.',
    contexte: 'TP de première année pour apprendre à manipuler le DOM en JavaScript : récupérer une donnée dans la page, la traiter avec un algorithme, puis afficher le résultat sans recharger la page.',
    objectifs: [],
    technologies: ['JavaScript', 'DOM', 'HTML', 'Algorithmique'],
    role: '[À compléter : ton rôle dans le projet]',
    realisations: [
      'Mot le plus long : découpage d’une citation en mots avec split(), puis recherche du plus long avec une boucle',
      'Palindrome : inversion d’un mot lettre par lettre et comparaison, sans tenir compte des majuscules',
      'Pyramide : construction d’une pyramide d’étoiles avec deux boucles imbriquées, selon le nombre de lignes saisi',
      'Tirage au sort : choix d’un élément au hasard dans une liste avec Math.random() et Math.floor()',
      'Code commenté ligne par ligne pour expliquer chaque étape',
    ],
    competences: [COMPETENCE.presenceEnLigne],
    captures: ['[À compléter : capture de l’une des applications]'],
    demo: '[À compléter : lien vers les quatre missions en ligne]',
    depot: '[À compléter : lien vers le code source sur GitHub]',
  },
  {
    id: 'chatbot',
    categorie: 'Développement',
    court: 'Chatbot du lycée',
    titre: 'Chatbot du lycée La Tournelle',
    periode: 'Du 01/06/26 au 04/07/26',
    resume: 'Un chatbot à boutons pour présenter les formations du lycée, créé avec Botpress, hébergé sur Netlify et relié au site WordPress de l’établissement.',
    contexte: 'Mission : améliorer les services numériques du lycée des métiers La Tournelle, à La Garenne-Colombes, avec un chatbot capable de présenter les formations et de répondre aux questions des futurs élèves et étudiants.',
    objectifs: [],
    technologies: ['Botpress', 'WordPress', 'Netlify', 'GitHub', 'HTML'],
    role: '[À compléter : ton rôle dans le projet]',
    realisations: [
      'Étude des trois types de chatbot (à boutons, à mots-clés, NLP) et choix d’une solution adaptée au lycée',
      'Essai de Dialogflow, puis passage à Botpress, plus adapté à un chatbot à boutons',
      'Menu principal : nos formations, visite virtuelle, organigramme de l’établissement, moyens de contact',
      'Correction des alertes de Botpress : chaque option reliée à un chemin logique',
      'Erreur 403 à l’insertion du code dans le site : chatbot hébergé sur une page Netlify, reliée au site WordPress par un bouton',
      'Versionnement et publication de la page sur GitHub',
    ],
    competences: [COMPETENCE.patrimoine, COMPETENCE.presenceEnLigne, COMPETENCE.modeProjet, COMPETENCE.developpementPro],
    captures: ['[À compléter : capture du chatbot]'],
    demo: '[À compléter : lien vers le chatbot en ligne]',
    depot: '[À compléter : lien vers le dépôt GitHub]',
  },
  {
    id: 'portfolio',
    categorie: 'Développement',
    court: 'Portfolio',
    titre: 'Portfolio professionnel',
    periode: '2026-2027',
    resume: 'Site présentant mon parcours, mes réalisations et mon dossier E5, en HTML, CSS et JavaScript.',
    contexte: 'Le portfolio est le support de l’épreuve E5 : il présente mon parcours de professionnalisation et chacune de mes réalisations.',
    objectifs: [],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Git', 'GitHub Pages'],
    role: 'Conception et développement de ce site.',
    realisations: [
      'Intégration responsive et accessible : navigation au clavier, contrastes, réduction des animations',
      'Formulaire de contact avec validation en JavaScript',
      'Versionnement avec Git et mise en ligne sur GitHub Pages',
    ],
    competences: [COMPETENCE.presenceEnLigne, COMPETENCE.developpementPro],
    captures: ['[À compléter : capture de l’accueil]'],
    demo: '[À compléter : URL du portfolio publié]',
    depot: '[À compléter : lien vers le dépôt GitHub du portfolio]',
  },
];


/* ---------- Veille technologique ---------- */
const VEILLE = {
  // Méthode : une entrée par outil ou source utilisé
  methode: [
    {
      titre: 'Documentation officielle',
      usage: 'Vérifier une information auprès de la source : spécifications, guides et notes de version.',
      outil: 'Sites consultés : [À compléter : liste]',
    },
    {
      titre: 'Flux RSS',
      usage: 'Suivre les blogs techniques et les actualités des outils étudiés.',
      outil: 'Agrégateur : [À compléter : nom de l’outil]',
    },
    {
      titre: 'Alertes',
      usage: 'Être prévenu quand un nouveau sujet apparaît sur un thème précis.',
      outil: 'Requêtes suivies : [À compléter : liste]',
    },
    {
      titre: 'Réseaux professionnels',
      usage: 'Repérer les retours d’expérience de développeurs et d’équipes.',
      outil: 'Comptes suivis : [À compléter : liste]',
    },
    {
      titre: 'Newsletters',
      usage: 'Recevoir régulièrement une sélection d’articles sur le développement.',
      outil: 'Newsletters : [À compléter : liste]',
    },
  ],

  // Fiches : copie un bloc, change les valeurs, et l’article apparaît tout seul.
  fiches: [
    {
      id: 'mcp',
      titre: 'Le Model Context Protocol (MCP) : connecter les assistants IA aux outils et données métier',
      date: '10 décembre 2026',
      theme: 'Développement logiciel et intégration des assistants IA',
      problematique: 'Les assistants IA manquent souvent du contexte réel d’un projet : structure des fichiers, schéma de base de données, documentation, suivi des tickets, logs. Copier-coller ces informations à la main fait perdre du temps et multiplie les connecteurs ponctuels. Comment standardiser l’accès des outils IA au contexte technique et métier, en maîtrisant la sécurité, les droits d’accès et la fiabilité ?',
      fonctionnement: [
        'Architecture standardisée : des échanges en JSON-RPC 2.0 entre une application hôte ou cliente (éditeur de code, assistant) et des serveurs MCP qui exposent des capacités normalisées.',
        'Resources : données ou documents en lecture seule (fichiers, schémas, documentation, référentiels).',
        'Tools : actions ou requêtes contrôlées (recherche ciblée, création de ticket, script de diagnostic), avec validation explicite.',
        'Prompts : modèles d’instructions réutilisables (revue de code, analyse d’anomalie, génération de tests).',
      ],
      apports: [
        'Moins d’allers-retours manuels entre l’environnement de développement et les outils métier.',
        'Des réponses plus cohérentes avec le code et les règles du projet.',
        'Une séparation nette entre consultation (Resources) et action (Tools).',
      ],
      limites: [
        'Un accès à des données sensibles ou à des actions d’écriture expose à des fuites, des erreurs d’exécution ou des injections d’instructions si les entrées et les droits ne sont pas filtrés.',
        'Principe du moindre privilège : lecture seule par défaut, environnement de test ou de préproduction.',
        'Authentifier et journaliser les appels, et vérifier toute proposition de code ou d’action avant exécution.',
      ],
      conclusion: 'Le MCP illustre une évolution du métier de développeur : passer d’un chatbot isolé à une intégration structurée et sécurisée entre l’IA, le code et les outils métier. Pour mon profil SLAM, cette veille renforce ma vigilance sur la conception d’interfaces propres, la gestion des droits d’accès, la protection des données et la responsabilité du développeur dans la validation des résultats.',
      sources: [
        {
          titre: 'Spécification du Model Context Protocol, version 2025-06-18',
          url: 'https://modelcontextprotocol.io/specification/2025-06-18',
          consulte: '10/12/2026',
        },
        {
          titre: 'Spécification 2025-06-18 : principes de sécurité et de confiance',
          url: 'https://modelcontextprotocol.io/specification/2025-06-18/index',
          consulte: '10/12/2026',
        },
        {
          titre: '[À compléter : article technique ou retour d’expérience]',
          url: '',
          consulte: '[À compléter : date de consultation]',
        },
      ],
    },
  ],
};


/* ---------- Stack technique ---------- */
const STACK = [
  {
    categorie: 'Systèmes et réseaux',
    items: ['Windows Server 2025', 'Active Directory (AD DS), GPO', 'DHCP, DNS', 'Debian 13', 'Ubuntu Server 22.04', 'Cisco Packet Tracer, GNS3', 'VMware Workstation Pro', 'VLAN, OSPF, RIPv2'],
  },
  {
    categorie: 'Applications et support',
    items: ['GLPI', 'LDAP', 'Apache, MariaDB', 'Botpress', 'WordPress, Netlify'],
  },
  {
    categorie: 'Langages',
    items: ['PHP 8.2, MVC maison', 'JavaScript', 'HTML5 et CSS3', 'Java', 'C', 'Algorithmique'],
  },
  {
    categorie: 'Données et conception',
    items: ['MySQL 8.0 et PDO', 'MCD et MLD, Mocodo', 'PHPUnit'],
  },
  {
    categorie: 'Électronique',
    items: ['KiCad', 'Quartus', 'Arduino'],
  },
  {
    categorie: 'Méthodes et bureautique',
    items: ['Git et GitHub', 'GitHub Pages', 'Travail en mode projet', 'Agile', 'Word, Excel'],
  },
];


/* ---------- Certifications et formations ----------
   statut : « Obtenue », « En cours », « Prévue » ou « Formation suivie ».
   attestation : lien vers un fichier de assets/documents/ ou une URL. */
const CERTIFICATIONS = [
  {
    nom: 'PIX',
    organisme: 'GIP PIX',
    statut: '[À compléter : niveau obtenu, ou en cours]',
    date: '[À compléter : date]',
    attestation: '[À compléter : attestation PIX]',
  },
  {
    nom: 'BAFA, formation générale',
    organisme: 'Ligue de l’enseignement du Val-d’Oise',
    statut: 'Formation suivie',
    date: 'Juillet 2023',
    attestation: '',
  },
  {
    nom: 'Formation PSGE, agent de sécurité évènementiel',
    organisme: '[À compléter : organisme]',
    statut: 'Formation suivie',
    date: 'Juillet 2024',
    attestation: '',
  },
];


/* ---------- Documents associés à l’épreuve E5 ----------
   fichier : chemin dans assets/documents/. Laisse vide tant que le document n’est pas déposé. */
const DOCUMENTS = [
  { titre: '[À compléter : tableau de synthèse des compétences, PDF]', fichier: '' },
  { titre: '[À compléter : fiches descriptives des projets, PDF]', fichier: '' },
];
