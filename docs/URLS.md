# Conservation des URL et des données

La PR de rangement du 5 décembre 2026 ne déplace ni n’efface aucun jeu. Les chemins ci-dessous restent inchangés.

| Entrée historique | Destination conservée |
| --- | --- |
| `games/TD.html` | `games/neon-defense/index.html` |
| `games/TD_Multiplayer.html` | `games/neon-defense/multiplayer.html` |
| `games/old_TD.html` | `games/neon-defense/archive/index.html` |
| `games/SN@KE.html` | `games/snake/index.html` |
| `games/SN@KEold.html` | `games/snake/archive/index.html` |
| `games/Project coming soon.html` | `games/project-coming-soon/index.html` |
| `games/test.html` | `games/pixel-trail/index.html` |
| `games/stickmine.html` | `games/stickmine/index.html` |
| `games/Clones.html` | `games/fluid-entities/index.html` |
| `games/AlgoTestMouse.html` | `games/algo-test-mouse/index.html` |
| `games/Encoreuntest.html` | `games/party-games/index.html` |

Les redirections existantes préservent paramètres et fragments. Les fichiers sources de ces redirections ne sont pas modifiés dans la PR. Le contenu de `games/`, les service workers de jeux, les clés de stockage, les identifiants de salons et `overdrill.html` sont conservés. Les anciens fragments du catalogue `#projects`, `#section-games` et `#section-tests` disposent d’ancres de compatibilité.

FluidEntities et Algo Test Mouse sont identiques octet pour octet au moment de l’audit (SHA-256 `c6eb183f2d3b5d46e1124351d05c12af0036ca451a00874a8fd628e79455ab4b`). Le catalogue n’affiche qu’Algo Test Mouse comme test technique ; l’autre URL et les deux exports restent accessibles.

Les anciens compteurs restent dans `/galleryStats/`. La réorganisation n’efface ni leur historique ni les bases Firebase. Les valeurs sont des mesures de navigation, pas une mesure fiable de joueurs actifs.
