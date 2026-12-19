import { Routes } from '@angular/router';
import { Store } from './store/store';
import { TasksPage } from './tasks-page/tasks-page';
import { ContactForm } from './contact-form/contact-form';

export const routes: Routes = [
  { path: '', component: TasksPage },
  { path: 'formulaire', component: ContactForm },
  { path: 'store', component: Store },
  { path: '**', redirectTo: '' },
];
