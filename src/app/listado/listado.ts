import { Component, inject } from '@angular/core';
import { NgFor } from '@angular/common';
import { PlantelService, Jugador } from '../plantel';

@Component({
  selector: 'app-listado',
  imports: [NgFor],
  templateUrl: './listado.html',
  styleUrl: './listado.css',
})
export class Listado {

    private plantel = inject(PlantelService);

  jugadores: Jugador[] = this.plantel.getJugadores();
  
  /*jugadores = [
    { id: 1, nombre: 'Jorge Broun',     posicion: 'Arquero',   camiseta: 1  },
    { id: 2, nombre: 'Carlos Quintana', posicion: 'Defensor',  camiseta: 2  },
    { id: 3, nombre: 'Ignacio Malcorra',posicion: 'CentroCampista',   camiseta: 10 },
    { id: 4, nombre: 'Marco Ruben',     posicion: 'Delantero', camiseta: 9  },
  ];*/
}
