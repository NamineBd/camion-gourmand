
import { useState } from "react";
import { menu, NOM, SLOGAN } from "./data/menu.js";
import { CATEGORIES } from "./utils/menu.js";
import Entete from "./components/Entete.jsx";
import SectionMenu from "./components/SectionMenu.jsx";

function App() {
  const [vegetarienUniquement, setVegetarienUniquement] = useState(false);

  const platsFiltres = vegetarienUniquement
    ? menu.filter((plat) => plat.vegetarien)
    : menu;

  return (
    <main>
      <Entete nom={NOM} slogan={SLOGAN} />

      <button onClick={() => setVegetarienUniquement(!vegetarienUniquement)}>
        {vegetarienUniquement
          ? "Voir tout le menu"
          : "Végétarien uniquement"}
      </button>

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
