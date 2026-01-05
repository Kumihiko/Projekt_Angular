import { Component, inject, OnInit } from '@angular/core';
import { RickMortyService } from '../rick-morty.service';
import { Location, Info } from '../models';

@Component({
  selector: 'app-locations-list',
  standalone: true,
  template: `
    <div class="container">
      <h2>Lokalizacje</h2>
      
      <div class="filters-panel">
        <input type="text" placeholder="Szukaj lokalizacji..." (input)="filterName($event)" />
      </div>
    
      <div class="grid">
        @for (loc of locations; track loc.id) {
          <div class="card">
            <div class="card-content">
              <h3>{{ loc.name }}</h3>
              <p>Typ: <strong>{{ loc.type }}</strong></p>
              <p>Wymiar: {{ loc.dimension }}</p>
            </div>
          </div>
        } @empty { <p>Brak wyników</p> }
      </div>

      <div class="pagination">
        <button (click)="changePage(currentPage - 1)" [disabled]="!info?.prev">Poprzednia</button>
        <span>Strona {{ currentPage }} z {{ info?.pages }}</span>
        <button (click)="changePage(currentPage + 1)" [disabled]="!info?.next">Następna</button>
      </div>
    </div>
  `
})
export class LocationsList implements OnInit {
  private service = inject(RickMortyService);
  locations: Location[] = [];
  info: Info | null = null;
  currentPage = 1;
  searchTerm = '';

  ngOnInit() { this.loadData(); }

  loadData() {
    this.service.getLocations(this.currentPage, this.searchTerm).subscribe(data => {
      this.locations = data.results;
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