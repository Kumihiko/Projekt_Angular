import { Component, inject, OnInit } from '@angular/core';
import { RickMortyService } from '../rick-morty.service';
import { Character, Info } from '../models';

@Component({
  selector: 'app-characters-list',
  standalone: true,
  template: `
    <div class="container">
      <h2>Postacie</h2>

      <div class="filters-panel">
        <input type="text" placeholder="Szukaj postaci..." (input)="filterName($event)" />
      </div>
      
      <div class="grid">
        @for (char of characters; track char.id) {
          <div class="card">
            <img [src]="char.image" [alt]="char.name">
            
            <div class="card-content">
              <h3>{{ char.name }}</h3>
              
              <div class="status-row">
                <span class="status-icon" [class]="char.status"></span>
                {{ char.status }} - {{ char.species }}
              </div>
            </div>
          </div>
        } @empty {
          <p>Brak wyników</p>
        }
      </div>

      <div class="pagination">
        <button (click)="changePage(currentPage - 1)" [disabled]="!info?.prev">Poprzednia</button>
        <span>Strona {{ currentPage }} z {{ info?.pages }}</span>
        <button (click)="changePage(currentPage + 1)" [disabled]="!info?.next">Następna</button>
      </div>
    </div>
  `
})
export class CharactersList implements OnInit {
  private service = inject(RickMortyService);
  characters: Character[] = [];
  info: Info | null = null;
  currentPage = 1;
  searchTerm = '';

  ngOnInit() { this.loadData(); }

  loadData() {
    this.service.getCharacters(this.currentPage, this.searchTerm).subscribe(data => {
      this.characters = data.results;
      this.info = data.info;
    });
  }

  filterName(event: Event) {
    this.searchTerm = (event.target as HTMLInputElement).value;
    this.currentPage = 1;
    this.loadData();
  }

  changePage(page: number) {
    this.currentPage = page;
    this.loadData();
  }
}