import { Component, model } from '@angular/core';
import { PanierComponent } from '../panier/panier';
import { Panier } from '../models/panier';

@Component({
  selector: 'app-header',
  imports: [PanierComponent],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  // Optionnel : quand fourni (page /store), le panier s'affiche dans le header.
  panier = model<Panier | undefined>(undefined);
}
