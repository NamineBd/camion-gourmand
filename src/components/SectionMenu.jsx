import CartePlat from "./CartePlat.jsx";

function SectionMenu({ titre, plats, quantites, modifierQuantite }) {
  return (
    <section>
      <h2>{titre} ({plats.length})</h2>
      <div className="grille">
        {plats.map((p) => (
          <CartePlat
            key={p.id}
            plat={p}
            quantite={quantites[p.id] || 0}
            modifierQuantite={modifierQuantite}
          />
        ))}
      </div>
    </section>
  );
}

export default SectionMenu;
