export interface Isearch {
  adult: boolean;
  backdrop_path: string;
  genre_ids: number[];
  id: number;

  original_title?: string;
  title?: string;
  release_date?: string;
  video?: boolean;

  original_name?: string;
  name?: string;
  first_air_date?: string;
  origin_country?: string[];

  original_language: string;
  overview: string;
  popularity: number;
  poster_path: string;
  vote_average: number;
  vote_count: number;
}
