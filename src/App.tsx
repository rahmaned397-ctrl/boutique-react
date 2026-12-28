import { BarreFiltres } from "./components/BarreFiltres.tsx";
import { useState } from "react";
import { Entete } from "./components/Entete.tsx";
import { Catalogue } from "./components/Catalogue.tsx";
import { Panier } from "./components/Panier.tsx";
import { catalogue } from "./catalogue.ts";
import { ajouterAuPanier, changerQuantite, nombreArticles, retirerDuPanier } from "./panier.ts";
import { trierProduits } from "./outils.ts";
import type { LignePanier, Produit, Tri } from "./types.ts";

function App() {
  const [panier, setPanier] = useState<LignePanier[]>([]);
  const [recherche, setRecherche] = useState("");
  const [categorie, setCategorie] = useState("toutes");
  const [tri, setTri] = useState<Tri>("aucun");

  function ajouter(produit: Produit): void {
    setPanier(ajouterAuPanier(panier, produit));
  }

  function retirer(idProduit: number): void {
    setPanier(retirerDuPanier(panier, idProduit));
  }

  function modifierQuantite(idProduit: number, quantite: number): void {
    setPanier(changerQuantite(panier, idProduit, quantite));
  }

  function vider(): void {
    if (window.confirm("Vider tout le panier ?")) {
      setPanier([]);
    }
  }

  const texte = recherche.trim().toLowerCase();
  const produitsAffiches = catalogue.filter((p) => {
    const bonneCategorie = categorie === "toutes" || p.categorie === categorie;
    const bonNom = p.nom.toLowerCase().includes(texte);
    return bonneCategorie && bonNom;
  });
  const produitsTries = trierProduits(produitsAffiches, tri);

  return (
    <>
      <Entete nombreArticles={nombreArticles(panier)} />
      <main className="page">
        <section>
          <BarreFiltres
            recherche={recherche}
            categorie={categorie}
            tri={tri}
            onTriChange={setTri}
            onRechercheChange={setRecherche}
            onCategorieChange={setCategorie}
          />
          <Catalogue produits={produitsTries} panier={panier} onAjouter={ajouter} />
        </section>
        <Panier lignes={panier} onRetirer={retirer} onChangerQuantite={modifierQuantite} onVider={vider} />
      </main>
    </>
  );
}

export default App;