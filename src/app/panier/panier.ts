import { Component, computed, model, signal } from '@angular/core';
import { Panier, Produit } from '../models/panier';

@Component({
  selector: 'app-panier',
  imports: [],
  templateUrl: './panier.html',
  styleUrl: './panier.css',
})
export class PanierComponent {
  panier = model.required<Panier>();

  nouveauNom = signal('');
  nouveauPrix = signal('');
  nouvelleQuantite = signal('1');

  peutAjouter = computed(
    () => this.nouveauNom().trim() !== '' && Number(this.nouveauPrix()) > 0,
  );

  ajouter() {
    if (!this.peutAjouter()) {
      return;
    }

    const produit: Produit = {
      id: this.prochainId(),
      nom: this.nouveauNom().trim(),
      prix: Number(this.nouveauPrix()),
      quantite: Math.max(1, Math.floor(Number(this.nouvelleQuantite()) || 1)),
    };

    this.modifier((panier) => panier.ajouter(produit));

    this.nouveauNom.set('');
    this.nouveauPrix.set('');
    this.nouvelleQuantite.set('1');
  }

  augmenter(id: number) {
    this.modifier((panier) => {
      const produit = panier.produits.find((p) => p.id === id);
      if (produit) {
        panier.ajouter({ ...produit, quantite: 1 });
      }
    });
  }

  diminuer(id: number) {
    this.modifier((panier) => panier.diminuer(id));
  }

  supprimer(id: number) {
    this.modifier((panier) => panier.supprimer(id));
  }

  vider() {
    this.modifier((panier) => panier.vider());
  }

  formatPrix(valeur: number): string {
    return valeur.toFixed(2) + ' €';
  }

  private prochainId(): number {
    return Math.max(0, ...this.panier().produits.map((p) => p.id)) + 1;
  }

  private modifier(action: (panier: Panier) => void) {
    const copie = new Panier(this.panier().produits);
    action(copie);
    this.panier.set(copie);
  }
}
