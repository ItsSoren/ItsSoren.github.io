# Portfolio de Sören

![Statut : Portfolio et catalogue en développement](https://img.shields.io/badge/Statut-Portfolio%20et%20catalogue%20en%20d%C3%A9veloppement-596780)
![Contribution : à préciser](https://img.shields.io/badge/Contribution-%C3%A0%20pr%C3%A9ciser-a78bfa)

Une sélection d’applications et de jeux, un espace d’apprentissage, et des expérimentations séparées. Aucun projet n’est présenté comme terminé sans validation.

[Contribution humaine et assistance IA](AI_USAGE.md) · [Portfolio](https://itssoren.github.io/)

## Navigation

- [Portfolio](https://itssoren.github.io/) : Gorilla Lab, Flōw, Sōlo et une sélection de jeux en développement.
- [Expérimentations et archives](https://itssoren.github.io/experiences.html) : projets en pause, essais et anciennes versions.
- [Convention de contribution](https://itssoren.github.io/contributions.html) : contribution humaine et assistance IA, sans pourcentages inventés.
- [Catalogue technique des jeux](games/README.md) et [correspondance des URL](docs/URLS.md).

## Structure

| Chemin | Rôle |
| --- | --- |
| `index.html` | Sélection principale, applications et apprentissage |
| `experiences.html` | Expérimentations et archives |
| `contributions.html` | Indications d’attribution et limites |
| `portfolio.css` | Présentation commune, responsive et navigation au clavier |
| `portfolio-stats.js` | Compteurs existants, séparés du rendu du catalogue |
| `games/` | Sources et exports des jeux, chemins historiques préservés |
| `overdrill.html` | Version autonome historique conservée |

## Prévisualisation

Depuis la racine, lancer `python -m http.server 8000`, puis ouvrir `http://localhost:8000/`. Aucun outil de compilation n’est nécessaire pour le portfolio. Les modules, services workers ou services cloud des jeux peuvent nécessiter HTTP/HTTPS et une connexion réseau.

Le catalogue et sa navigation sont du HTML statique : ils restent lisibles si JavaScript ou Firebase est indisponible. Les compteurs, eux, demandent une connexion et les autorisations du service existant.

## Choix de présentation

SN@KE (signalé non fonctionnel) et Project Coming Soon (signalé en pause) quittent la sélection principale. Pixel Trail, Party Games, STICKMINE, Ascension Stellaire et Gridus restent accessibles comme expérimentations, leur finition restant à confirmer. FluidEntities et Algo Test Mouse sont deux copies identiques du même export : une seule entrée technique est affichée, sans effacer les fichiers.

CESTUS, Dark Rift et SPACE BREACH sont présentés **en développement**. Aucun jeu n’a été joué durant l’audit. Un HTTP 200 signifie seulement que la page est servie.

## Compatibilité et données

Aucun fichier de jeu, identifiant cloud, service worker de jeu, clé de sauvegarde ou chemin historique n’est déplacé ou supprimé. Les compteurs gardent `/galleryStats/`, les slugs historiques et les clés `sorens_games_*`. Les chiffres représentent des chargements, clics et navigateurs enregistrés, pas des personnes vérifiées ni des sessions de jeu.

Les bases Firebase et leurs règles ne sont pas modifiées par cette PR. Les jeux et applications ont leurs propres dépendances : tester leurs fonctions en situation réelle reste nécessaire.
