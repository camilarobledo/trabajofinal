import { Component } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { MovieItem } from '../movie-item/movie-item';
import { Movie } from '../models/movie';
import { MovieService } from '../movie';  

@Component({
  selector: 'app-movie-list',
  imports: [NgFor,NgIf, MovieItem],
  templateUrl: './movie-list.html',
  styleUrl: './movie-list.css',
})
export class MovieList {

    movies: Movie[] = [];

  /*movies: Movie[] = [
    { title: 'The Matrix',        year: 1999, description: 'Neo descubre la verdad.' },
    { title: 'Inception',         year: 2010, description: 'Sueños dentro de sueños.' },
    { title: 'Interstellar',      year: 2014, description: 'Viaje para salvar a la humanidad.' },
    { title: 'The Dark Knight',   year: 2008, description: 'Batman vs. Joker.' },
    { title: 'Arrival',           year: 2016, description: 'Lenguaje y alienígenas.' },
    { title: 'Parasite',          year: 2019, description: 'Sátira social coreana.' },
    { title: 'Whiplash',          year: 2014, description: 'Música y obsesión.' },
    { title: 'Gladiator',         year: 2000, description: 'Honor y venganza en Roma.' },
    { title: 'Spirited Away',     year: 2001, description: 'Viaje fantástico animado.' },
    { title: 'Mad Max: Fury Road',year: 2015, description: 'Acción postapocalíptica.' },
  ];*/

  selectedMovie: string | null = null;

  constructor(private movieService: MovieService) {}

    ngOnInit(): void {
    this.movies = this.movieService.getMovies();
  }
    onMovieSelected(movieTitle: string) {
    this.selectedMovie = movieTitle;
  }
}
