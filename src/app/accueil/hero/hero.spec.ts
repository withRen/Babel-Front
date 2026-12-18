import { TestBed } from '@angular/core/testing';
import { Hero } from './hero';

// Un composant se teste par ce qu'il affiche et par les événements qu'il émet
describe('Hero', () => {
  async function creer() {
    const fixture = TestBed.createComponent(Hero);
    await fixture.whenStable();
    return fixture;
  }

  it('affiche un seul titre de niveau 1', async () => {
    const fixture = await creer();
    const page = fixture.nativeElement as HTMLElement;

    const titres = page.querySelectorAll('h1');
    expect(titres.length).toBe(1);
    expect(titres[0].textContent).toContain('Bibliothèque de Babel');
  });

  it('émet "rechercher" au clic sur le premier bouton', async () => {
    const fixture = await creer();
    let emis = 0;
    fixture.componentInstance.rechercher.subscribe(() => emis++);

    const boutons = (fixture.nativeElement as HTMLElement).querySelectorAll('button');
    boutons[0].click();

    expect(emis).toBe(1);
  });

  it('émet "auHasard" au clic sur le second bouton', async () => {
    const fixture = await creer();
    let emis = 0;
    fixture.componentInstance.auHasard.subscribe(() => emis++);

    const boutons = (fixture.nativeElement as HTMLElement).querySelectorAll('button');
    boutons[1].click();

    expect(emis).toBe(1);
  });
});
