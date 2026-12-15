// La carte du food-truck. prix en euros.
// categorie : "entree" | "plat" | "dessert" | "boisson"
export const NOM = "Le Camion Gourmand";
export const SLOGAN = "Cuisine de rue, faite maison";

export const menu = [
  { id: 1, nom: "Soupe à l'oignon", categorie: "entree", prix: 6.5, vegetarien: true, epuise: false, description: "Gratinée au comté" },
  { id: 2, nom: "Nems au poulet", categorie: "entree", prix: 7, vegetarien: false, epuise: false, description: "Quatre nems, sauce nuoc-mâm" },
  { id: 3, nom: "Houmous et pain pita", categorie: "entree", prix: 6, vegetarien: true, epuise: false, description: "Pois chiches, citron, tahini" },
  { id: 4, nom: "Burger classique", categorie: "plat", prix: 13.5, vegetarien: false, epuise: false, description: "Bœuf, cheddar, oignons confits" },
  { id: 5, nom: "Burger végétarien", categorie: "plat", prix: 13, vegetarien: true, epuise: false, description: "Galette de lentilles, avocat" },
  { id: 6, nom: "Tacos au poulet", categorie: "plat", prix: 12, vegetarien: false, epuise: true, description: "Poulet mariné, salsa, coriandre" },
  { id: 7, nom: "Bowl falafel", categorie: "plat", prix: 12.5, vegetarien: true, epuise: false, description: "Falafels, quinoa, sauce yaourt" },
  { id: 8, nom: "Cookie géant", categorie: "dessert", prix: 3.5, vegetarien: true, epuise: false, description: "Chocolat noir et noisettes" },
  { id: 9, nom: "Tiramisu", categorie: "dessert", prix: 5, vegetarien: true, epuise: true, description: "Recette de la maison" },
  { id: 10, nom: "Salade de fruits", categorie: "dessert", prix: 4.5, vegetarien: true, epuise: false, description: "Fruits de saison" },
  { id: 11, nom: "Citronnade maison", categorie: "boisson", prix: 3.5, vegetarien: true, epuise: false, description: "Citron, menthe, sucre de canne" },
  { id: 12, nom: "Thé glacé", categorie: "boisson", prix: 3, vegetarien: true, epuise: false, description: "Pêche ou framboise" },
];
