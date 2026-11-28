import { Component, model } from '@angular/core';
import { Header } from '../header/header';
import { Panier } from '../models/panier';

/** En-tête de la page /store : le panier est affiché dans le header. */
@Component({
  selector: 'app-store-header',
  imports: [Header],
  templateUrl: './store-header.html',
  styleUrl: './store-header.css',
})
export class StoreHeader {
  panier = model.required<Panier>();
}
