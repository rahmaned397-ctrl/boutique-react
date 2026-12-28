import { estTri } from "../outils.ts";
import type { Tri } from "../types.ts";

type BarreFiltresProps = {
    recherche: string;
    categorie: string;
    tri: Tri;
    onTriChange: (tri: Tri) => void;
    onRechercheChange: (recherche: string) => void;
    onCategorieChange: (categorie: string) => void;
};

export function BarreFiltres({
    recherche,
    categorie,
    onRechercheChange,
    onCategorieChange,
    tri,
    onTriChange,
}: BarreFiltresProps) {
    return (
        <div className="filtres">
            <input
                type="search"
                placeholder="Rechercher un produit"
                value={recherche}
                onChange={(evenement) => onRechercheChange(evenement.target.value)}
            />
            <select value={categorie} onChange={(evenement) => onCategorieChange(evenement.target.value)}>
                <option value="toutes">Toutes les catégories</option>
                <option value="vetements">Vêtements</option>
                <option value="chaussures">Chaussures</option>
                <option value="accessoires">Accessoires</option>
                <option value="maison">Maison</option>
            </select>
            <select
                value={tri}
                onChange={(evenement) => {
                    const valeur = evenement.target.value;
                    if (estTri(valeur)) onTriChange(valeur);
                }}
            >
                <option value="aucun">Ordre du catalogue</option>
                <option value="prix-croissant">Prix croissant</option>
                <option value="prix-decroissant">Prix décroissant</option>
                <option value="nom">Nom (A à Z)</option>
            </select>
        </div>
    );
}