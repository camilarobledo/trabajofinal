import { Routes } from '@angular/router';
import { MovieComponent } from './movies/movies';
import { EjerciciosComponent } from './ejercicios/ejercicios';

export const routes: Routes = [
  { path: '', redirectTo: 'ejercicios', pathMatch: 'full' }, 
  { path: 'ejercicios', component: EjerciciosComponent },
  { path: 'pelis', component: MovieComponent },
  { path: '**', redirectTo: 'ejercicios' },
];
