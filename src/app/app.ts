import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

//import { Mensajes } from './mensajes/mensajes'; //Ejercicio 2
//import { NombreComponente } from './nombre-componente/nombre-componente'; //Ejercicio 3
//import { Listado } from './listado/listado'; //Ejercicio 4
import { Header } from './header/header'; //Ejercicio 5
import { Footer } from './footer/footer'; //Ejercicio 6
//import { MovieList } from './movie-list/movie-list'; //Ejercicio 7

@Component({
  selector: 'app-root',
  standalone:true,
  imports: [RouterOutlet, Header, Footer],
  //imports: [RouterOutlet, Mensajes, NombreComponente, Listado, Header, Footer, MovieList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('nombre-app');
}
