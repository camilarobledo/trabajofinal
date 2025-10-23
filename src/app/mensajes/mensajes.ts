import { Component } from '@angular/core';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-mensajes',
  standalone: true,            
  imports: [NgIf],             
  templateUrl: './mensajes.html',
  styleUrls: ['./mensajes.css'], 
})
export class Mensajes {
  mensaje1: string = 'Primero Argentina';
  mensaje2: string = 'Segundo Francia';
  ocultarSegundo: boolean = false; 
}

