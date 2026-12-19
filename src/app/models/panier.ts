export interface Produit {
  id: number;
  nom: string;
  prix: number;
  quantite: number;
}

export class Panier {
  private _produits: Produit[] = [];

  constructor(produits: readonly Produit[] = []) {
    this._produits = produits.map((produit) => ({ ...produit }));
  }

  get produits(): readonly Produit[] {
    return this._produits;
  }

  ajouter(produit: Produit): void {
    const existant = this._produits.find((p) => p.id === produit.id);

    if (existant) {
      existant.quantite += produit.quantite;
    } else {
      this._produits.push({ ...produit });
    }
  }

  diminuer(id: number): void {
    const produit = this._produits.find((p) => p.id === id);
    if (!produit) {
      return;
    }

    produit.quantite -= 1;
    if (produit.quantite <= 0) {
      this.supprimer(id);
    }
  }

  supprimer(id: number): void {
    this._produits = this._produits.filter((produit) => produit.id !== id);
  }

  vider(): void {
    this._produits = [];
  }

  total(): number {
    const somme = this._produits.reduce(
      (total, produit) => total + produit.prix * produit.quantite,
      0,
    );
    return Math.round(somme * 100) / 100;
  }

  nombreArticles(): number {
    return this._produits.reduce((total, produit) => total + produit.quantite, 0);
  }

  nombreProduits(): number {
    return this._produits.length;
  }

  quantiteDe(id: number): number {
    return this._produits.find((produit) => produit.id === id)?.quantite ?? 0;
  }

  prixMoyen(): number {
    const articles = this.nombreArticles();
    if (articles === 0) {
      return 0;
    }
    return Math.round((this.total() / articles) * 100) / 100;
  }

  produitLePlusCher(): Produit | undefined {
    return this._produits.reduce<Produit | undefined>(
      (plusCher, produit) => (!plusCher || produit.prix > plusCher.prix ? produit : plusCher),
      undefined,
    );
  }

  estVide(): boolean {
    return this._produits.length === 0;
  }
}
