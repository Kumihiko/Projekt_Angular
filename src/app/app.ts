import { Component } from '@angular/core';
import { RouterLink, RouterOutlet, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar">
      <h1>Projekt Rick and morty</h1>
      <div class="links">
        <a routerLink="/characters" routerLinkActive="active">Postacie</a>
        <a routerLink="/episodes" routerLinkActive="active">Odcinki</a>
        <a routerLink="/locations" routerLinkActive="active">Lokalizacje</a>
      </div>
    </nav>
    <router-outlet></router-outlet>
  `,
  styles: [`
    .navbar {
      background-color: #ffffff;
      padding: 1rem 2rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      margin-bottom: 20px;
    }
    .navbar h1 { margin: 0; font-size: 1.5rem; color: #0c2c4c; }
    .links a {
      margin-left: 20px;
      text-decoration: none;
      color: #333;
      font-weight: 600;
      font-size: 1.1rem;
      transition: color 0.2s;
    }
    .links a:hover { color: #97ce4c; }
    .links a.active { color: #97ce4c; border-bottom: 2px solid #97ce4c; }
  `]
})
export class App {}