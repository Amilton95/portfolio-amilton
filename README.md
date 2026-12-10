# Portfolio d’Amil, BTS SIO option SLAM

Site statique : HTML, CSS et JavaScript, sans dépendance ni étape de compilation.

## Structure

| Fichier ou dossier | Rôle |
|---|---|
| `index.html` | Les 8 sections : Accueil, À propos, Projets, Veille, Épreuve E5, Stages, Certifications, Contact |
| `css/style.css` | L’apparence. Les couleurs sont dans `:root`, en haut du fichier |
| `js/donnees.js` | **Tout le contenu** : projets, veille, compétences, certifications, documents |
| `js/main.js` | Le comportement : menu, filtres, rendu, formulaire. Inutile de le modifier |
| `assets/cv/` | Dépose ici `CV-Amil.pdf` |
| `assets/documents/` | Fiches descriptives E5, tableau de synthèse, rapports et certificats de stage |
| `assets/img/` | Captures d’écran des projets |

## 1. Compléter le contenu

Tous les emplacements à remplir sont écrits `[À compléter : …]`. Sur le site, ils apparaissent en violet pointillé.

Pour les retrouver tous, depuis le dossier du site :

```bash
grep -rn "À compléter" .
```

Quelques points à traiter :

- **Projets de développement** : remplace `dev-1` et `dev-2` dans `PROJETS` (`js/donnees.js`). Le tableau E5 se met à jour seul si tu renseignes `competences`.
- **Captures** : place l’image dans `assets/img/`, puis indique son chemin dans `captures`, par exemple `'assets/img/mallet-ad.png'`.
- **Nouveau projet** : copie un bloc de `PROJETS`, change `id`, puis remplis les champs. Il apparaît dans la liste et dans le filtre.
- **Nouvelle fiche de veille** : copie un bloc de `VEILLE.fiches`.
- **Intitulés du référentiel** : ceux de `COMPETENCE` (`js/donnees.js`) sont rédigés d’après les sources publiques. Vérifie-les sur le référentiel officiel du BTS SIO avant de publier.
- **Prénom** : il vient de `IDENTITE.prenom` et s’affiche automatiquement dans le site.

## 2. Formulaire de contact (Formspree)

1. Crée un compte sur formspree.io, puis un nouveau formulaire.
2. Copie son identifiant, de la forme `xabcdefg`, et colle-le dans `IDENTITE.formspreeId` (`js/donnees.js`).
3. Si Formspree demande de confirmer une adresse e-mail, valide-la.
4. Teste le formulaire **sur le site publié**. Sans identifiant, le site affiche un message au lieu d’envoyer.

## 3. Publier sur GitHub Pages (gratuit)

1. Crée un dépôt public sur GitHub, par exemple `portfolio-amil`.
2. Ajoute tous les fichiers à la **racine** du dépôt, avec *Add file → Upload files*, ou avec `git push`.
3. Va dans **Settings → Pages → Build and deployment**. Sous *Source*, choisis **Deploy from a branch**, puis la branche `main` et le dossier `/ (root)`.
4. Attends une à deux minutes. Le site est à l’adresse `https://<ton-pseudo>.github.io/portfolio-amil/`.

## 4. Avant de partager le lien

- [ ] La recherche de `À compléter` ne renvoie plus rien
- [ ] Le CV se télécharge depuis l’accueil
- [ ] Les fiches PDF s’ouvrent depuis l’épreuve E5
- [ ] Le filtre des projets fonctionne, catégorie et technologie
- [ ] Le menu s’ouvre sur téléphone
- [ ] Le formulaire envoie un message de test
- [ ] Les liens externes (LinkedIn, GitHub, démonstrations, dépôts) répondent

## 5. Veille technologique

La fiche sur le Model Context Protocol cite la spécification officielle en version 2025-06-18. Une version plus récente existe (2026-07-28). Avant publication, vérifie laquelle tu veux citer, puis mets à jour la date de consultation dans `VEILLE.fiches`.


