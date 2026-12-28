import type { Produit } from "../types.ts";
import { CarteProduit } from "./CarteProduit.tsx";
import { quantiteDans } from "../panier.ts";
import type { LignePanier } from "../types.ts";

type CatalogueProps = {
    panier: LignePanier[];
    produits: Produit[];
    onAjouter: (produit: Produit) => void;
};

export function Catalogue({ produits, panier, onAjouter }: CatalogueProps) {
    if (produits.length === 0) {
        return <p>Aucun produit ne correspond à votre recherche.</p>;
    }

    return (
        <div className="grille">
            {produits.map((produit) => (
                <CarteProduit
                    key={produit.id}
                    produit={produit}
                    quantiteDansPanier={quantiteDans(panier, produit.id)}
                    onAjouter={onAjouter}
                />
            ))}
        </div>
    );
}