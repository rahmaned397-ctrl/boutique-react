import { formatPrix } from "../outils.ts";
import { totalPanier } from "../panier.ts";
import type { LignePanier } from "../types.ts";

type PanierProps = {
    onVider: () => void;
    lignes: LignePanier[];
    onRetirer: (idProduit: number) => void;
    onChangerQuantite: (idProduit: number, quantite: number) => void;
};

export function Panier({ lignes, onRetirer, onChangerQuantite, onVider }: PanierProps) {
    return (
        <aside className="panier">
            <h2>Mon panier</h2>
            {lignes.length === 0 && <p>Votre panier est vide.</p>}
            <ul>
                {lignes.map((ligne) => (
                    <li key={ligne.produit.id}>
                        <button type="button" onClick={() => onChangerQuantite(ligne.produit.id, ligne.quantite - 1)}>
                            -
                        </button>
                        {" "}{ligne.quantite}
                        <button
                            type="button"
                            disabled={ligne.quantite >= ligne.produit.stock}
                            onClick={() => onChangerQuantite(ligne.produit.id, ligne.quantite + 1)}
                        >
                            +
                        </button>
                        {" "}{ligne.produit.nom} : {formatPrix(ligne.produit.prix * ligne.quantite)}
                        <button type="button" onClick={() => onRetirer(ligne.produit.id)}>
                            Retirer
                        </button>
                    </li>
                ))}
            </ul>
            <p className="total">
                Total : <strong>{formatPrix(totalPanier(lignes))}</strong>
            </p>
            <button type="button" disabled={lignes.length === 0} onClick={onVider}>
                Vider le panier
            </button>
        </aside>
    );
}