/* ==========================================================================
   COMPORTEMENT DU SITE
   - menu mobile, barre fixe et section active
   - rendu des projets, de la veille, de la stack, du tableau E5 et des certifications
   - filtres des projets par catégorie et technologie
   - formulaire de contact : validation puis envoi via Formspree
   Les contenus viennent de js/donnees.js : ne pas les écrire ici.
   ========================================================================== */

(function () {
  'use strict';

  /* ---------- Utilitaires ---------- */

  // Repère un emplacement à compléter, du type « [À compléter : …] »
  const EMPLACEMENT = /\[À compléter[^\]]*\]/g;

  function estAFaire(texte) {
    return typeof texte === 'string' && texte.trim().indexOf('[À compléter') === 0;
  }

  // Ajoute un texte à un élément. Les emplacements à compléter sont mis en évidence.
  function ajouterTexte(parent, texte) {
    let fin = 0;
    for (const correspondance of texte.matchAll(EMPLACEMENT)) {
      const debut = correspondance.index;
      if (debut > fin) {
        parent.appendChild(document.createTextNode(texte.slice(fin, debut)));
      }
      const marque = document.createElement('span');
      marque.className = 'a-completer';
      marque.textContent = correspondance[0];
      parent.appendChild(marque);
      fin = debut + correspondance[0].length;
    }
    if (fin < texte.length) {
      parent.appendChild(document.createTextNode(texte.slice(fin)));
    }
  }

  // Crée un élément. Les enfants sont des nœuds ou des textes.
  function el(balise, attributs, enfants) {
    const noeud = document.createElement(balise);
    Object.keys(attributs || {}).forEach((cle) => noeud.setAttribute(cle, attributs[cle]));
    (enfants || []).forEach((enfant) => {
      if (enfant === null || enfant === undefined || enfant === false) return;
      if (typeof enfant === 'string') ajouterTexte(noeud, enfant);
      else noeud.appendChild(enfant);
    });
    return noeud;
  }

  // Liste simple à partir d’un tableau de textes
  function liste(elements, classe) {
    return el('ul', { class: classe || '' }, elements.map((texte) => el('li', {}, [texte])));
  }

  // Lien externe, ou marque « à compléter » si l’adresse n’est pas renseignée
  function lien(adresse, libelle) {
    if (!adresse || estAFaire(adresse)) {
      const marque = document.createElement('span');
      marque.className = 'a-completer';
      marque.textContent = adresse || '[À compléter : lien]';
      return marque;
    }
    return el('a', { href: adresse, target: '_blank', rel: 'noopener noreferrer' }, [libelle || adresse]);
  }


  /* ---------- Identité ---------- */

  function remplirIdentite() {
    document.querySelectorAll('[data-identite]').forEach((noeud) => {
      noeud.textContent = IDENTITE[noeud.dataset.identite] || '';
    });

    document.querySelectorAll('[data-lien]').forEach((ancre) => {
      const cle = ancre.dataset.lien;
      const valeur = IDENTITE[cle];
      if (estAFaire(valeur)) {
        ancre.href = '#contact';
        ancre.classList.add('a-completer');
      } else if (cle === 'email') {
        ancre.href = 'mailto:' + valeur;
      } else {
        ancre.href = valeur;
        ancre.target = '_blank';
        ancre.rel = 'noopener noreferrer';
      }
    });

    document.getElementById('annee').textContent = new Date().getFullYear();
  }


  /* ---------- Menu et barre fixe ---------- */

  function initialiserMenu() {
    const barre = document.getElementById('barre');
    const boutonMenu = document.getElementById('menu-bouton');
    const menu = document.getElementById('menu');

    function ouvrirMenu(ouvrir) {
      barre.classList.toggle('menu-ouvert', ouvrir);
      boutonMenu.setAttribute('aria-expanded', String(ouvrir));
    }

    boutonMenu.addEventListener('click', () => {
      ouvrirMenu(!barre.classList.contains('menu-ouvert'));
    });

    // Un clic sur un lien referme le menu mobile
    menu.addEventListener('click', (evenement) => {
      if (evenement.target.closest('a')) ouvrirMenu(false);
    });

    document.addEventListener('keydown', (evenement) => {
      if (evenement.key === 'Escape') ouvrirMenu(false);
    });

    // La barre prend un fond dès qu’on quitte le haut de page
    const surveillerDefilement = () => {
      barre.classList.toggle('defile', window.scrollY > 12);
    };
    window.addEventListener('scroll', surveillerDefilement, { passive: true });
    surveillerDefilement();

    // Le lien de la section visible est marqué comme actif
    const liens = Array.from(menu.querySelectorAll('a[href^="#"]'));
    const observateur = new IntersectionObserver((entrees) => {
      entrees.forEach((entree) => {
        if (!entree.isIntersecting) return;
        liens.forEach((lienMenu) => {
          const actif = lienMenu.getAttribute('href') === '#' + entree.target.id;
          if (actif) lienMenu.setAttribute('aria-current', 'true');
          else lienMenu.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    liens
      .map((lienMenu) => document.querySelector(lienMenu.getAttribute('href')))
      .filter(Boolean)
      .forEach((section) => observateur.observe(section));
  }


  /* ---------- Accueil : aperçu ---------- */

  function rendreApercu() {
    const conteneur = document.getElementById('apercu');
    APERCU.forEach((item) => {
      conteneur.appendChild(el('div', { class: 'apercu-item' }, [
        el('h3', { class: 'apercu-titre' }, [item.titre]),
        el('p', {}, [item.texte]),
      ]));
    });
  }


  /* ---------- Stack technique ---------- */

  function rendreStack() {
    const conteneur = document.getElementById('stack');
    STACK.forEach((groupe) => {
      conteneur.appendChild(el('div', { class: 'stack-groupe' }, [
        el('dt', {}, [groupe.categorie]),
        el('dd', {}, [liste(groupe.items, 'liste-inline')]),
      ]));
    });
  }


  /* ---------- Projets ---------- */

  const listeProjets = document.getElementById('liste-projets');
  const groupeFiltres = document.getElementById('filtres-categorie');
  const selectTechno = document.getElementById('filtre-techno');
  const messageVide = document.getElementById('projets-vide');
  const entrees = []; // { projet, article } pour filtrer sans reconstruire la liste

  let filtreCategorie = 'Toutes';
  let filtreTechno = '';

  function creerCapture(capture, titre) {
    // Un chemin vers une image devient une vraie image ; sinon, un emplacement à compléter
    if (capture.indexOf('assets/') === 0) {
      return el('figure', { class: 'capture' }, [
        el('img', { src: capture, alt: 'Capture d’écran : ' + titre, loading: 'lazy' }),
      ]);
    }
    return el('figure', { class: 'capture-vide' }, [capture]);
  }

  function creerProjet(projet) {
    const captures = projet.captures.map((capture) => creerCapture(capture, projet.titre));

    const detail = el('div', { class: 'projet-detail' }, [
      el('div', {}, [el('h4', {}, ['Contexte']), el('p', {}, [projet.contexte])]),
      projet.objectifs.length ? el('div', {}, [el('h4', {}, ['Objectifs du sujet']), liste(projet.objectifs)]) : null,
      el('div', {}, [el('h4', {}, ['Technologies']), liste(projet.technologies, 'liste-inline')]),
      el('div', {}, [el('h4', {}, ['Mon rôle']), el('p', {}, [projet.role])]),
      el('div', {}, [el('h4', {}, ['Ce que j’ai réalisé']), liste(projet.realisations)]),
      el('div', {}, [el('h4', {}, ['Compétences visées']), liste(projet.competences)]),
      el('div', {}, [el('h4', {}, ['Preuves']), el('div', { class: 'captures' }, captures)]),
      el('div', {}, [
        el('h4', {}, ['Liens']),
        el('p', { class: 'liens-projet' }, [
          el('span', { class: 'lien-libelle' }, ['Démonstration']),
          lien(projet.demo, 'Voir la démonstration'),
          el('span', { class: 'lien-libelle' }, ['Dépôt']),
          lien(projet.depot, 'Voir le dépôt'),
        ]),
      ]),
    ]);

    return el('article', { class: 'projet' }, [
      el('div', { class: 'projet-entete' }, [
        el('p', { class: 'projet-categorie' }, [projet.categorie]),
        el('p', {}, [projet.periode]),
      ]),
      el('div', { class: 'projet-corps' }, [
        el('h3', {}, [projet.titre]),
        el('p', { class: 'projet-resume' }, [projet.resume]),
        el('details', { class: 'projet-details' }, [
          el('summary', {}, ['Détails du projet']),
          detail,
        ]),
      ]),
    ]);
  }

  function appliquerFiltres() {
    let visibles = 0;
    entrees.forEach(({ projet, article }) => {
      const categorieOk = filtreCategorie === 'Toutes' || projet.categorie === filtreCategorie;
      const technoOk = !filtreTechno || projet.technologies.indexOf(filtreTechno) !== -1;
      const correspond = categorieOk && technoOk;
      article.hidden = !correspond;
      if (correspond) visibles += 1;
    });
    messageVide.hidden = visibles > 0;
  }

  function initialiserFiltres() {
    // Boutons par catégorie
    const categories = ['Toutes'].concat(Array.from(new Set(PROJETS.map((p) => p.categorie))));
    categories.forEach((categorie) => {
      const bouton = el('button', {
        type: 'button',
        class: 'filtre',
        'aria-pressed': String(categorie === 'Toutes'),
      }, [categorie]);

      bouton.addEventListener('click', () => {
        filtreCategorie = categorie;
        groupeFiltres.querySelectorAll('.filtre').forEach((b) => {
          b.setAttribute('aria-pressed', String(b === bouton));
        });
        appliquerFiltres();
      });
      groupeFiltres.appendChild(bouton);
    });

    // Liste déroulante par technologie (les emplacements à compléter sont exclus)
    const technologies = Array.from(new Set(PROJETS.flatMap((p) => p.technologies)))
      .filter((techno) => !estAFaire(techno))
      .sort((a, b) => a.localeCompare(b, 'fr'));

    selectTechno.appendChild(el('option', { value: '' }, ['Toutes les technologies']));
    technologies.forEach((techno) => {
      selectTechno.appendChild(el('option', { value: techno }, [techno]));
    });
    selectTechno.addEventListener('change', () => {
      filtreTechno = selectTechno.value;
      appliquerFiltres();
    });
  }

  function rendreProjets() {
    PROJETS.forEach((projet) => {
      const article = creerProjet(projet);
      entrees.push({ projet, article });
      listeProjets.appendChild(article);
    });
    initialiserFiltres();
  }


  /* ---------- Veille ---------- */

  function creerFiche(fiche) {
    const sources = fiche.sources.map((source) => {
      const titre = source.url && !estAFaire(source.url)
        ? el('a', { href: source.url, target: '_blank', rel: 'noopener noreferrer' }, [source.titre])
        : source.titre;
      return el('li', {}, [titre, ' (consulté le ' + source.consulte + ')']);
    });

    return el('article', { class: 'fiche' }, [
      el('div', { class: 'fiche-entete' }, [
        el('h3', {}, [fiche.titre]),
        el('dl', { class: 'fiche-meta' }, [
          el('div', {}, [el('dt', {}, ['Date']), el('dd', {}, [fiche.date])]),
          el('div', {}, [el('dt', {}, ['Thème']), el('dd', {}, [fiche.theme])]),
        ]),
      ]),
      el('div', { class: 'fiche-corps' }, [
        el('h4', {}, ['Problématique']),
        el('p', {}, [fiche.problematique]),
        el('h4', {}, ['Fonctionnement']),
        liste(fiche.fonctionnement),
        el('h4', {}, ['Apports pour le travail en équipe']),
        liste(fiche.apports),
        el('h4', {}, ['Limites, sécurité et bonnes pratiques']),
        liste(fiche.limites),
        el('h4', {}, ['Lien avec mon parcours SLAM']),
        el('p', {}, [fiche.conclusion]),
        el('h4', {}, ['Sources']),
        el('ul', { class: 'sources' }, sources),
      ]),
    ]);
  }

  function rendreVeille() {
    const methode = document.getElementById('veille-methode');
    VEILLE.methode.forEach((item) => {
      methode.appendChild(el('div', { class: 'veille-item' }, [
        el('dt', {}, [item.titre]),
        el('dd', {}, [item.usage]),
        el('dd', { class: 'veille-outil' }, [item.outil]),
      ]));
    });

    const fiches = document.getElementById('veille-fiches');
    VEILLE.fiches.forEach((fiche) => fiches.appendChild(creerFiche(fiche)));
  }


  /* ---------- Épreuve E5 : tableau de synthèse et documents ---------- */

  function rendreSynthese() {
    const conteneur = document.getElementById('synthese');
    const tableau = el('table', { class: 'tableau' }, [
      el('caption', { class: 'sr-only' }, ['Correspondance entre les projets et les compétences du référentiel SLAM']),
    ]);

    // En-tête : un projet par colonne
    tableau.appendChild(el('thead', {}, [
      el('tr', {}, [
        el('th', { scope: 'col' }, ['Compétence']),
        ...PROJETS.map((projet) => el('th', { scope: 'col' }, [projet.court])),
      ]),
    ]));

    // Corps : un groupe par bloc de compétences
    REFERENTIEL.forEach((bloc) => {
      const corps = el('tbody', {}, [
        el('tr', { class: 'bloc-ligne' }, [
          el('th', { colspan: String(PROJETS.length + 1), scope: 'colgroup' }, [bloc.titre]),
        ]),
      ]);

      bloc.items.forEach((competence) => {
        const cellules = PROJETS.map((projet) => {
          const proposee = projet.competences.indexOf(competence) !== -1;
          return el('td', {}, proposee
            ? [
              el('span', { class: 'point', 'aria-hidden': 'true' }, ['●']),
              el('span', { class: 'sr-only' }, ['Proposé']),
            ]
            : []);
        });
        corps.appendChild(el('tr', {}, [el('th', { scope: 'row' }, [competence]), ...cellules]));
      });

      tableau.appendChild(corps);
    });

    conteneur.appendChild(tableau);
  }

  function rendreDocuments() {
    const ulDocuments = document.getElementById('documents');
    DOCUMENTS.forEach((doc) => {
      const contenu = doc.fichier && !estAFaire(doc.fichier)
        ? el('a', { href: doc.fichier, target: '_blank', rel: 'noopener noreferrer' }, [doc.titre])
        : doc.titre;
      ulDocuments.appendChild(el('li', {}, [contenu]));
    });
  }


  /* ---------- Certifications ---------- */

  function rendreCertifications() {
    const tableau = document.getElementById('certifications-tableau');
    tableau.appendChild(el('thead', {}, [
      el('tr', {}, [
        el('th', { scope: 'col' }, ['Certification']),
        el('th', { scope: 'col' }, ['Organisme']),
        el('th', { scope: 'col' }, ['Statut']),
        el('th', { scope: 'col' }, ['Date']),
        el('th', { scope: 'col' }, ['Attestation']),
      ]),
    ]));

    const corps = el('tbody', {});
    CERTIFICATIONS.forEach((certif) => {
      corps.appendChild(el('tr', {}, [
        el('td', {}, [certif.nom]),
        el('td', {}, [certif.organisme]),
        el('td', {}, [certif.statut]),
        el('td', {}, [certif.date]),
        el('td', {}, [lien(certif.attestation, 'Voir l’attestation')]),
      ]));
    });
    tableau.appendChild(corps);
  }


  /* ---------- Formulaire de contact ---------- */

  // Règles de validation, une par champ. Les messages sont affichés sous le champ.
  const REGLES = {
    nom: {
      valider: (champ) => champ.value.trim().length >= 2,
      erreur: 'Indique ton nom, deux caractères minimum.',
    },
    email: {
      valider: (champ) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(champ.value.trim()),
      erreur: 'Saisis une adresse e-mail valide.',
    },
    sujet: {
      valider: (champ) => champ.value !== '',
      erreur: 'Choisis un sujet dans la liste.',
    },
    message: {
      valider: (champ) => champ.value.trim().length >= 20,
      erreur: 'Ton message doit compter au moins 20 caractères.',
    },
    consentement: {
      valider: (champ) => champ.checked,
      erreur: 'Coche la case pour que ton message puisse être traité.',
    },
  };

  function formspreeConfigure() {
    return Boolean(IDENTITE.formspreeId) && !estAFaire(IDENTITE.formspreeId);
  }

  function afficherRetour(message, classe) {
    const retour = document.getElementById('formulaire-retour');
    retour.textContent = message;
    retour.className = 'formulaire-retour ' + classe;
    retour.hidden = false;
  }

  function initialiserFormulaire() {
    const formulaire = document.getElementById('formulaire');
    if (!formulaire) return;

    // Vérifie un champ, affiche ou masque son message d’erreur
    function verifierChamp(nom) {
      const champ = formulaire.elements.namedItem(nom);
      const erreur = document.getElementById('erreur-' + nom);
      const valide = REGLES[nom].valider(champ);
      champ.setAttribute('aria-invalid', String(!valide));
      erreur.textContent = valide ? '' : REGLES[nom].erreur;
      erreur.hidden = valide;
      return valide;
    }

    // Une fois un champ signalé, sa correction est vérifiée en direct
    formulaire.addEventListener('input', (evenement) => {
      const nom = evenement.target.name;
      if (REGLES[nom] && evenement.target.getAttribute('aria-invalid') === 'true') {
        verifierChamp(nom);
      }
    });
    formulaire.addEventListener('change', (evenement) => {
      const nom = evenement.target.name;
      if (REGLES[nom] && evenement.target.getAttribute('aria-invalid') === 'true') {
        verifierChamp(nom);
      }
    });

    formulaire.addEventListener('submit', async (evenement) => {
      evenement.preventDefault();

      // 1. Validation de tous les champs
      const noms = Object.keys(REGLES);
      const resultats = noms.map((nom) => verifierChamp(nom));
      if (resultats.indexOf(false) !== -1) {
        const premier = noms.find((nom) => formulaire.elements.namedItem(nom).getAttribute('aria-invalid') === 'true');
        afficherRetour('Vérifie les champs signalés.', 'retour-erreur');
        formulaire.elements.namedItem(premier).focus();
        return;
      }

      // 2. Piège à robots : le champ caché ne doit jamais être rempli
      if (formulaire.elements.namedItem('_gotcha').value) {
        formulaire.reset();
        afficherRetour('Message envoyé. Merci, je te réponds dès que possible.', 'retour-succes');
        return;
      }

      // 3. Formspree pas encore configuré : on ne fait pas semblant d’envoyer
      if (!formspreeConfigure()) {
        afficherRetour('Le formulaire n’est pas encore branché sur son service d’envoi. Utilise l’adresse e-mail indiquée dans cette section.', 'retour-erreur');
        return;
      }

      // 4. Envoi
      const bouton = document.getElementById('envoyer');
      bouton.disabled = true;
      bouton.textContent = 'Envoi en cours…';

      try {
        const reponse = await fetch('https://formspree.io/f/' + IDENTITE.formspreeId, {
          method: 'POST',
          body: new FormData(formulaire),
          headers: { Accept: 'application/json' },
        });

        if (reponse.ok) {
          formulaire.reset();
          afficherRetour('Message envoyé. Merci, je te réponds dès que possible.', 'retour-succes');
        } else {
          const donnees = await reponse.json().catch(() => ({}));
          const messages = (donnees.errors || []).map((erreur) => erreur.message).join(' ');
          afficherRetour(messages || 'L’envoi a échoué. Réessaie dans quelques instants.', 'retour-erreur');
        }
      } catch (erreur) {
        afficherRetour('Connexion impossible. Vérifie ta connexion puis réessaie.', 'retour-erreur');
      } finally {
        bouton.disabled = false;
        bouton.textContent = 'Envoyer le message';
      }
    });
  }


  /* ---------- Démarrage ---------- */

  function demarrer() {
    remplirIdentite();
    initialiserMenu();
    rendreApercu();
    rendreStack();
    rendreProjets();
    rendreVeille();
    rendreSynthese();
    rendreDocuments();
    rendreCertifications();
    initialiserFormulaire();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', demarrer);
  } else {
    demarrer();
  }
})();
