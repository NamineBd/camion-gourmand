// Outils déjà écrits : vous pouvez les importer dans vos composants.

/** Les catégories, dans l'ordre d'affichage, avec leur titre. */
export const CATEGORIES = [
  { id: "entree", titre: "Entrées" },
  { id: "plat", titre: "Plats" },
  { id: "dessert", titre: "Desserts" },
  { id: "boisson", titre: "Boissons" },
];

/** Formate un prix : 6.5 donne "6,50 €". */
export const formaterPrix = (prix) => `${prix.toFixed(2).replace(".", ",")} €`;
