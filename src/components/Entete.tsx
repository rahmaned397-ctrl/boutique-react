type EnteteProps = {
    nombreArticles: number;
};

export function Entete({ nombreArticles }: EnteteProps) {
    return (
        <header className="entete">
            <h1>Mini-boutique</h1>
            <p>
                Panier
                {nombreArticles > 0 && <span className="badge">{nombreArticles}</span>}
            </p>
        </header>
    );
}