
import { useState } from "react";
import { menu, NOM, SLOGAN } from "./data/menu.js";
import { CATEGORIES, formaterPrix } from "./utils/menu.js";
import Entete from "./components/Entete.jsx";
import SectionMenu from "./components/SectionMenu.jsx";

function App() {
  const [vegetarienUniquement, setVegetarienUniquement] = useState(false);
  const [masquerEpuises, setMasquerEpuises] = useState(false);
  const [quantites, setQuantites] = useState({});
  const [recherche, setRecherche] = useState("");

  const texteRecherche = recherche.trim().toLowerCase();

  const platsFiltres = menu.filter(
    (plat) =>
      (!vegetarienUniquement || plat.vegetarien) &&
      (!masquerEpuises || !plat.epuise) &&
      (
        plat.nom.toLowerCase().includes(texteRecherche) ||
        plat.description.toLowerCase().includes(texteRecherche)
      )
  );

  const modifierQuantite = (id, variation) => {
    setQuantites((precedentes) => ({
      ...precedentes,
      [id]: Math.max(0, (precedentes[id] || 0) + variation),
    }));
  };

  const platsChoisis = menu.filter((plat) => (quantites[plat.id] || 0) > 0);
  const total = platsChoisis.reduce(
    (somme, plat) => somme + plat.prix * quantites[plat.id],
    0
  );

  const viderCommande = () => setQuantites({});

  return (
    <main>
      <Entete nom={NOM} slogan={SLOGAN} />

      <div className="filtres">
        <input
          type="text"
          placeholder="Rechercher un plat..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />

        <button
          type="button"
          className={vegetarienUniquement ? "actif" : ""}
          onClick={() => setVegetarienUniquement((actif) => !actif)}
        >
          {vegetarienUniquement
            ? "Afficher tout le menu"
            : "Végétarien uniquement"}
        </button>

        <button
          type="button"
          className={masquerEpuises ? "actif" : ""}
          onClick={() => setMasquerEpuises((actif) => !actif)}
        >
          {masquerEpuises
            ? "Afficher les plats épuisés"
            : "Masquer les plats épuisés"}
        </button>
      </div>

      {CATEGORIES.map(({ id, titre }) => (
        <SectionMenu
          key={id}
          titre={titre}
          plats={platsFiltres.filter((plat) => plat.categorie === id)}
          quantites={quantites}
          modifierQuantite={modifierQuantite}
        />
      ))}

      <section className="commande">
        <h2>Ma commande</h2>
        {platsChoisis.length === 0 ? (
          <p>Aucun plat choisi.</p>
        ) : (
          <>
            <ul>
              {platsChoisis.map((plat) => (
                <li key={plat.id}>
                  {plat.nom} x{quantites[plat.id]} - {" "}
                  {formaterPrix(plat.prix * quantites[plat.id])}
                </li>
              ))}
            </ul>
            <p className="total">Total : {formaterPrix(total)}</p>
            <button type="button" onClick={viderCommande}>
              Tout vider
            </button>
          </>
        )}
      </section>
      {platsFiltres.length === 0 ? (
        <p>Aucun plat ne correspond à votre recherche.</p>
      ) : (
        CATEGORIES.map(({ id, titre }) => {
          const platsCategorie = platsFiltres.filter(
            (plat) => plat.categorie === id
          );

          if (platsCategorie.length === 0) {
            return null;
          }

          return (
            <SectionMenu
              key={id}
              titre={titre}
              plats={platsCategorie}
            />
          );
        })
      )}
    </main>
  );
}

export default App;
