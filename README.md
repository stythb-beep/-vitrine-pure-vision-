# [Nom du composant] – [PURE VISION - AUDIOVISUELLE]
Démo en ligne : [(https://pure-vision.fr)]

## Contexte

Le site actuel de Pure Vision est presque entièrement noir et ne propose aucun mode clair. Ce choix pose un problème de contraste : les textes secondaires, les liens et les éléments d'interface se fondent dans le fond, ce qui nuit à la lisibilité, surtout en plein soleil ou sur mobile (usage courant en Guadeloupe).
**Cible :** les marques, institutions et entrepreneurs qui découvrent l'agence depuis un smartphone ou un ordinateur.
**Objectif :** proposer une page vitrine claire, lisible et accessible (contraste AA, navigation clavier), avec une palette centralisée dans des variables CSS pour pouvoir la faire évoluer facilement.

## Ce que j'ai fait

- **Intégration responsive (Grid / Flexbox, variables CSS)**
  - Palette centralisée dans `:root` (`--noir`, `--bleu`, `--accent`, `--clair`, `--texte`, `--focus`, `--r`) : un changement de couleur se fait à un seul endroit.
  - Fond de page blanc, texte sombre (`#1b1f27`), sections alternées avec un gris très clair (`#f4f6f8`). Les zones de marque (en-tête, hero, appel final, pied de page) passent du noir à un gris-bleu (`#667084`).
  - **Flexbox** : en-tête, menu, logos clients, boutons d'action.
  - **Grid** : bloc présentation (2 colonnes, 1 colonne sous 48 rem), cartes chiffres / réalisations / zones avec `repeat(auto-fit, minmax(15rem, 1fr))` qui s'adaptent sans media query.
  - Menu burger sous 56 rem, typographie fluide avec `clamp()`, images et vidéo en `max-width: 100%`, `loading="lazy"` sur les images sous la ligne de flottaison.

- **Interaction JS (DOM, fichier `JS/main.js`)**
  - **Menu mobile** : le bouton bascule la classe `ouvert` et met à jour `aria-expanded`. Les sous-menus fonctionnent au clic et au clavier, et la touche `Échap` les referme.
  - **Vidéo du hero** : bouton « Mettre la vidéo en pause / Lancer la vidéo » avec `aria-pressed`. Si l'utilisateur a activé `prefers-reduced-motion`, la vidéo démarre en pause.
  - **Bandeau cookies** : affiché à la première visite, choix mémorisé dans `localStorage` (protégé par `try/catch`), réouvrable via « Gérer mes cookies » dans le pied de page.

- **Accessibilité**
  - HTML sémantique : `header`, `nav` (avec `aria-label`), `main`, `section` reliées à leur titre par `aria-labelledby`, `footer`, listes `ul`, `blockquote` + `time`.
  - Lien d'évitement « Aller au contenu principal » (`.skip`), `:focus-visible` avec contour de 3 px, cibles tactiles d'au moins 44 px.
  - Vidéo décorative (`aria-hidden`, muette) avec contrôle de pause (WCAG 2.2.2), animations désactivées avec `prefers-reduced-motion`.
  - **Contrastes mesurés** (ratio WCAG, seuil AA = 4,5:1 pour le texte, 3:1 pour l'interface) :

    | Association | Ratio | AA |
    |---|---|---|
    | Texte `#1b1f27` sur blanc | 16,5:1 | ✅ |
    | Sur-titres `#4a5568` sur blanc | 7,5:1 | ✅ |
    | Texte noir sur boutons `#ff9666` | 9,8:1 | ✅ |
    | Texte blanc sur en-tête `#667084` | 5,0:1 | ✅ |
    | Texte `#e6e9ee` sur pied de page `#667084` | 4,1:1 | ❌ (à corriger) |
    | Contour de focus `#b35c00` sur fond `#667084` | 1,05:1 | ❌ (à corriger) |

  - **Score Lighthouse Accessibilité :** avant : `__ /100` → après : `__ /100`

## Avant / après

| | Avant | Après |
|---|---|---|
| Fond principal | Noir | Blanc, sections gris clair |
| Zones de marque | Noir | Gris-bleu `#667084` |
| Palette | Couleurs en dur | Variables CSS |
| Contraste du texte courant | Insuffisant à plusieurs endroits | 16,5:1 (AAA) |
| Navigation clavier | Non vérifiée | Lien d'évitement, focus visible, menu au clavier |
| Vidéo | Lecture automatique sans contrôle | Bouton pause + respect de `prefers-reduced-motion` |
| Lighthouse (accessibilité) | `__` | `__` |

*(Insérer ici les captures : page d'accueil avant / après sur mobile et sur ordinateur, et les rapports Lighthouse.)*

## Compétences mobilisées

HTML sémantique, CSS responsive (variables, Grid, Flexbox, `clamp()`), JavaScript DOM (`classList`, attributs ARIA, `matchMedia`, `localStorage`), accessibilité (RGAA / WCAG, ARIA, navigation clavier, calcul de contraste), Git.

## Pistes d'amélioration

1. **Ajouter un vrai sélecteur de thème clair / sombre** : le site est aujourd'hui en thème clair uniquement. Les variables CSS sont déjà en place : il reste à définir une palette sombre dans `[data-theme="dark"]`, un bouton avec `aria-pressed`, la mémorisation dans `localStorage` et le suivi de `prefers-color-scheme`.
2. **Corriger les contrastes restants** : éclaircir le texte du pied de page (ou assombrir `--noir`) pour dépasser 4,5:1, et utiliser un contour de focus blanc ou jaune sur les zones `--noir`. Vérifier aussi le texte du hero, car la vidéo (opacité 0,45) éclaircit le fond.
3. **Terminer le contenu et la sémantique** : rétablir le `<h1>` du hero (actuellement en commentaire, alors que la section y fait référence avec `aria-labelledby="h1"`), remplacer les textes d'attente (`[Nom]`, `[Client 1]`, titre et description de la page) et renseigner des `alt` utiles pour les images.
4. **Passer en mobile first** : réécrire les media queries (aujourd'hui en `max-width`) en `min-width`, et compresser la vidéo du hero (6,7 Mo) et les images `.webp` lourdes pour améliorer la performance.
