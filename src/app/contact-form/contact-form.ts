import { Component, model, signal } from '@angular/core';

@Component({
  selector: 'app-contact-form',
  standalone: true,
  templateUrl: './contact-form.html',
  styleUrl: './contact-form.css',
})
export class ContactForm {
  protected readonly email = signal('');
  protected readonly nom = model('');
}
