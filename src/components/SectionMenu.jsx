import CartePlat from "./CartePlat.jsx";

function SectionMenu({ titre, plats }) {
  return (
    <section>
      <h2>{titre} ({plats.length})</h2>
      <div className="grille">
        {plats.map((p) => (
          <CartePlat key={p.id} plat={p} />
        ))}
      </div>
    </section>
  );
}

export default SectionMenu;
