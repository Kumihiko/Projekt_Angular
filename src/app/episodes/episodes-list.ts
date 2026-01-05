import { Component, inject, OnInit } from '@angular/core';
import { RickMortyService } from '../rick-morty.service';
import { Episode, Info } from '../models';

@Component({
  selector: 'app-episodes-list',
  standalone: true,
  template: `
    <div class="container">
      <h2>Odcinki</h2>
      
      <div class="filters-panel">
        <input type="text" placeholder="Szukaj odcinka..." (input)="filterName($event)" />
      </div>

      <div class="grid">
        @for (ep of episodes; track ep.id) {
          <div class="card">
            <div class="card-content">
              <h3>{{ ep.episode }}</h3>
              <p><strong>{{ ep.name }}</strong></p>
              <p>Data emisji: {{ ep.air_date }}</p>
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
export class EpisodesList implements OnInit {
  private service = inject(RickMortyService);
  episodes: Episode[] = [];
  info: Info | null = null;
  currentPage = 1;
  searchTerm = '';

  ngOnInit() { this.loadData(); }

  loadData() {
    this.service.getEpisodes(this.currentPage, this.searchTerm).subscribe(data => {
      this.episodes = data.results;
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