import { formaterPrix } from "../utils/menu.js";

function CartePlat({ plat, quantite, modifierQuantite }) {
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
      <div className="quantite">
        <button
          type="button"
          aria-label={`Retirer une quantité de ${nom}`}
          disabled={quantite === 0}
          onClick={() => modifierQuantite(plat.id, -1)}
        >
          -
        </button>
        <span className="nombre" aria-live="polite">{quantite}</span>
        <button
          type="button"
          aria-label={`Ajouter une quantité de ${nom}`}
          disabled={epuise}
          onClick={() => modifierQuantite(plat.id, 1)}
        >
          +
        </button>
      </div>
    </article>
  );
}

export default CartePlat;
