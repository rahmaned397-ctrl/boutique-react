import { formatPrix } from "../outils.ts";
import type { Produit } from "../types.ts";

type CarteProduitProps = {
    produit: Produit;
    quantiteDansPanier: number;
    onAjouter: (produit: Produit) => void;
};

export function CarteProduit({ produit, quantiteDansPanier, onAjouter }: CarteProduitProps) {
    const epuise = produit.stock === 0;
    const stockAtteint = !epuise && quantiteDansPanier >= produit.stock;

    return (
        <article className="carte">
            <h3>{produit.nom}</h3>
            <p className="prix">{formatPrix(produit.prix)}</p>
            <button type="button" disabled={epuise || stockAtteint} onClick={() => onAjouter(produit)}>
                {epuise ? "Épuisé" : stockAtteint ? "Stock atteint" : "Ajouter au panier"}
            </button>
        </article>
    );
}