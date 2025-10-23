import { Injectable } from '@angular/core';
import { Movie } from './models/movie';

@Injectable({
  providedIn: 'root'
})
export class MovieService {
  private readonly movies: Movie[] = [
    { title: 'The Matrix',         year: 1999, description: 'Neo descubre la verdad.' },
    { title: 'Inception',          year: 2010, description: 'Sueños dentro de sueños.' },
    { title: 'Interstellar',       year: 2014, description: 'Viaje para salvar a la humanidad.' },
    { title: 'The Dark Knight',    year: 2008, description: 'Batman vs. Joker.' },
    { title: 'Arrival',            year: 2016, description: 'Lenguaje y alienígenas.' },
    { title: 'Parasite',           year: 2019, description: 'Sátira social coreana.' },
    { title: 'Whiplash',           year: 2014, description: 'Música y obsesión.' },
    { title: 'Gladiator',          year: 2000, description: 'Honor y venganza en Roma.' },
    { title: 'Spirited Away',      year: 2001, description: 'Viaje fantástico animado.' },
    { title: 'Mad Max: Fury Road', year: 2015, description: 'Acción postapocalíptica.' },
  ];

  getMovies(): Movie[] {
    return this.movies;
  }
  
}
