import { Injectable } from '@angular/core';

export type Jugador = {
  id: number;
  nombre: string;
  posicion: string;
  camiseta: number;
};

@Injectable({
  providedIn: 'root'
})
export class PlantelService {
  private readonly jugadores: Jugador[] = [
    { id: 1, nombre: 'Jorge Broun',      posicion: 'Arquero',         camiseta: 1  },
    { id: 2, nombre: 'Carlos Quintana',  posicion: 'Defensor',        camiseta: 2  },
    { id: 3, nombre: 'Ignacio Malcorra', posicion: 'CentroCampista',  camiseta: 10 },
    { id: 4, nombre: 'Marco Ruben',      posicion: 'Delantero',       camiseta: 9  },
  ];

  getJugadores(): Jugador[] {
    return this.jugadores;
  }
}
  
