
import { useState } from "react";
import { menu, NOM, SLOGAN } from "./data/menu.js";
import { CATEGORIES } from "./utils/menu.js";
import Entete from "./components/Entete.jsx";
import SectionMenu from "./components/SectionMenu.jsx";

function App() {
  const [vegetarienUniquement, setVegetarienUniquement] = useState(false);
  const [masquerEpuises, setMasquerEpuises] = useState(false);

  const platsFiltres = menu.filter(
    (plat) =>
      (!vegetarienUniquement || plat.vegetarien) &&
      (!masquerEpuises || !plat.epuise)
  );

  return (
    <main>
      <Entete nom={NOM} slogan={SLOGAN} />

      <div className="filtres">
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
        />
      ))}
    </main>
  );
}

export default App;
