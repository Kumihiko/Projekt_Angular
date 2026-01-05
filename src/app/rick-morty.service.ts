import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiResponse, Character, Episode, Location } from './models';

@Injectable({
  providedIn: 'root',
})
export class RickMortyService {
  private http = inject(HttpClient);
  private apiUrl = 'https://rickandmortyapi.com/api';

  getCharacters(page: number = 1, name: string = ''): Observable<ApiResponse<Character>> {
    return this.http.get<ApiResponse<Character>>(
      `${this.apiUrl}/character/?page=${page}&name=${name}`
    );
  }

  getEpisodes(page: number = 1, name: string = ''): Observable<ApiResponse<Episode>> {
    return this.http.get<ApiResponse<Episode>>(
      `${this.apiUrl}/episode/?page=${page}&name=${name}`
    );
  }

  getLocations(page: number = 1, name: string = ''): Observable<ApiResponse<Location>> {
    return this.http.get<ApiResponse<Location>>(
      `${this.apiUrl}/location/?page=${page}&name=${name}`
    );
  }
}