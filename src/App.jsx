import { menu, NOM, SLOGAN } from "./data/menu.js";
import { CATEGORIES } from "./utils/menu.js";
import Entete from "./components/Entete.jsx";
import SectionMenu from "./components/SectionMenu.jsx";

function App() {
  return (
    <main>
      <Entete nom={NOM} slogan={SLOGAN} />
      {CATEGORIES.map(({ id, titre }) => (
        <SectionMenu key={id} titre={titre} plats={menu.filter((p) => p.categorie === id)} />
      ))}
    </main>
  );
}

export default App;
