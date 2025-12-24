import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class SearchService {
  readonly _HttpClient = inject(HttpClient);

  getMovieSearch(name: string = ''): Observable<any> {
    return this._HttpClient.get('https://api.themoviedb.org/3/search/movie', {
      params: {
        query: name,
        include_adult: 'false',
        language: 'en-US',
        page: '1',
      },
    });
  }

  getSeriesSearch(name: string = ''): Observable<any> {
    return this._HttpClient.get('https://api.themoviedb.org/3/search/tv', {
      params: {
        query: name,
        include_adult: 'false',
        language: 'en-US',
        page: '1',
      },
    });
  }
}
