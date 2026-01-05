import { Routes } from '@angular/router';
import { CharactersList } from './characters/characters-list';
import { EpisodesList } from './episodes/episodes-list';
import { LocationsList } from './locations/locations-list';

export const routes: Routes = [
  { path: 'characters', component: CharactersList },
  { path: 'episodes', component: EpisodesList },
  { path: 'locations', component: LocationsList },
  { path: '**', redirectTo: 'characters' }
];