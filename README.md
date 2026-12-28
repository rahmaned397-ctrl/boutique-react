# Mini-boutique React

Mini-boutique en React et TypeScript : catalogue, recherche, filtre par catégorie et panier.

## Auteur

Abdou Rahmane Diallo

## Lancer le projet

```bash
npm install
npm run dev
```

## Comparaison des deux ateliers

### Combien de fois écrivait-on afficherPanier() ou afficherCatalogue() ?

Dans l’atelier 1 (partie 1) : 3 appels à afficherPanier() et 1 à afficherCatalogue(), qui était aussi donnée à deux écouteurs. Dans l’atelier 2 : aucun, React met l’écran à jour quand l’état change.

### Quels fichiers sont identiques, et pourquoi ?

types.ts, catalogue.ts, outils.ts et panier.ts. Ils contiennent des données et des calculs, sans manipulation de la page.

### Un avantage et une difficulté

Avantage : l’écran se met à jour automatiquement. Difficulté : transmettre les fonctions entre les composants avec les props.

## Site en ligne

https://rahmaned397-ctrl.github.io/boutique-react/