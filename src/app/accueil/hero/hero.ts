import { Component, output } from '@angular/core';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.html',
})
export class Hero {
  // Les événements remontent : c'est la page qui décide où l'on va
  readonly rechercher = output<void>();
  readonly auHasard = output<void>();
}
