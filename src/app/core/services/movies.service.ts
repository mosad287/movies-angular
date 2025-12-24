import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MoviesService {
  readonly _HttpClient = inject(HttpClient);

  popularMpvies(page: number = 1): Observable<any> {
    return this._HttpClient.get('https://api.themoviedb.org/3/movie/popular', {
      params: { language: 'en-US', page },
    });
  }

  topRatedMovies(): Observable<any> {
    return this._HttpClient.get(
      'https://api.themoviedb.org/3/movie/top_rated',
      {
        params: { language: 'en-US', page: '1' },
      }
    );
  }
}
