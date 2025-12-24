import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class KeywordsService {
  readonly _HttpClient = inject(HttpClient);

  // movie keywords
  getMovieKeywords(movieId: any): Observable<any> {
    return this._HttpClient.get(
      `https://api.themoviedb.org/3/movie/${movieId}/keywords`
    );
  }

  // series keywords
  getSeriesKeywords(seriesId: any): Observable<any> {
    return this._HttpClient.get(
      `https://api.themoviedb.org/3/tv/${seriesId}/keywords`
    );
  }
}
