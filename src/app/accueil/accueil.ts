import { Component } from '@angular/core';
import { Hero } from './hero/hero';

@Component({
  selector: 'app-accueil',
  imports: [Hero],
  template: '<app-hero />',
})
export class Accueil {}
