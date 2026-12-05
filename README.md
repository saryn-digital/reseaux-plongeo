# Réseaux sociaux automatiques Plongéo

Robot qui publie seul sur la page Facebook **Plongéo** et sur son compte Instagram,
depuis GitHub Actions (aucun ordinateur allumé).

## Ce qui est publié

- **Lundi, mercredi, vendredi vers 11 h 45** : un post teaser (image seule ou carrousel)
  sur Facebook et Instagram, puis le même sujet en story sur les deux réseaux.
- Les sujets (`src/contenus.mjs`) se suivent dans l'ordre : annonce, avant / après,
  méthode en 3 étapes, coulisses (vue Plan, plan coté, fiche projet, textures, rendu),
  dossier de déclaration préalable, mire, question aux pisciniers. Puis la liste repart.
- Visuels générés à la volée (`src/visuels.mjs`) aux couleurs du site plongeo.fr :
  nuit #0B1220, eau #46E3F0 → #0A84FF, police Inter Tight. Photos et captures dans `src/photos/`.

## Réglages

- Instagram : **@plongeo_app** (compte professionnel, à relier à la page Facebook).
- `src/config.json` : identifiant de la page Facebook, portefeuille Meta « Plongéo » (1471358151087048).
- Secret GitHub `META_TOKEN_PLONGEO` : clé de l'utilisateur système « Publieur Plongéo ».

Ajouter un sujet : une entrée de plus dans `src/contenus.mjs`.
Voir tous les visuels : `npm ci && node src/lancer.mjs apercu` (dossier `apercu/`).

Lancer à la main : onglet Actions → « Plongéo (publication automatique) » → Run workflow
(case « Essai » pour préparer sans publier).
