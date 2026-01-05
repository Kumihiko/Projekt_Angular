export interface Info {
  count: number;
  pages: number;
  next: string | null;
  prev: string | null;
}

export interface ApiResponse<T> {
  info: Info;
  results: T[];
}

export interface Character {
  id: number;
  name: string;
  status: string;
  species: string;
  image: string;
}

export interface Episode {
  id: number;
  name: string;
  air_date: string;
  episode: string;
}

export interface Location {
  id: number;
  name: string;
  type: string;
  dimension: string;
}