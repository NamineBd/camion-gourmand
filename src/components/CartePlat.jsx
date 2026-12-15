import { formaterPrix } from "../utils/menu.js";

function CartePlat({ plat }) {
  const { nom, description, prix, vegetarien, epuise } = plat;

  return (
    <article className={epuise ? "carte epuise" : "carte"}>
      <div>
        {vegetarien && <span className="badge badge-vege">Végétarien</span>}
        {epuise && <span className="badge badge-epuise">Épuisé</span>}
      </div>
      <h3>{nom}</h3>
      <p className="description">{description}</p>
      <p className="prix">{formaterPrix(prix)}</p>
    </article>
  );
}

export default CartePlat;
