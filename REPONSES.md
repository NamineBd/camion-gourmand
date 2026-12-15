# Réponses BDANE Namine & TETE BENISSAN Koko Adjo Julienne

## Q1

- Arbre des composants :

```text
App
|-- Entete
|-- SectionMenu 
    |-- CartePlat 
```  

Props :

- Entete : nom (string), slogan (string).
- SectionMenu : titre (string), plats (Array<{ id: number, nom: string, categorie: string, prix: number, vegetarien: boolean, epuise: boolean, description: string }>).
- CartePlat : plat (objet plat avec les champs ci-dessus).

## Q2 

- map produit un tableau de `<SectionMenu>` : une section pour chaque catégorie, dans l'ordre de CATEGORIES.

- Chaque `SectionMenu` reçoit `titre` et `plats`, le résultat de `menu.filter((p) => p.categorie === id)`.

- `App` affiche donc 4 `SectionMenu` : Entrées, Plats, Desserts et Boissons.

## Q3 

- Classe de l'article : `epuise` décide avec un opérateur ternaire : `epuise ? "carte epuise" : "carte"`.
- Badge végétarien : rendu conditionnel avec &&, n'affiche le badge que si `vegetarien` vaut `true`.
- Badge épuisé : rendu conditionnel avec `&&`, n'affiche le badge que si `epuise` vaut `true`.

## Q4

`key` aide React à identifier chaque élément d'une liste lors des rendus. Elle est utilisée dans `App` sur chaque `<SectionMenu key={id}>` et dans `SectionMenu` sur chaque `<CartePlat key={p.id}>`.

Après retrait de `key={p.id}` et rechargement, la console affiche :

```text
Each child in a list should have a unique "key" prop.%s%s
Check the render method of `SectionMenu`.
```

## Q5

Il faut modifier uniquement [src/data/menu.js](src/data/menu.js) : ajouter l'objet du plat avec `categorie: "dessert"` et un nouvel `id` unique.

[src/utils/menu.js](src/utils/menu.js) ne doit pas être modifié : `"dessert"` existe déjà dans `CATEGORIES` avec le titre `"Desserts"`. L'ajout sera filtré automatiquement dans `menu.filter((p) => p.categorie === "dessert")` et affiché dans cette section.

## Q6

Nous placerions cet état dans `CartePlat`, par exemple `const [quantite, setQuantite] = useState(1)`, car chaque plat doit avoir sa propre quantité indépendante des autres.