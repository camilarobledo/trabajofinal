import { Component } from '@angular/core';
import { Mensajes } from '../mensajes/mensajes';
import { NombreComponente } from '../nombre-componente/nombre-componente';
import { Listado } from '../listado/listado';

@Component({
  selector: 'app-ejercicios',
  imports: [Mensajes, NombreComponente, Listado],
  templateUrl: './ejercicios.html',
  styleUrl: './ejercicios.css',
})
export class EjerciciosComponent {

}
