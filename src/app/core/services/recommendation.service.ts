import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class RecommendationService {
  readonly _HttpClient = inject(HttpClient);

  getMovieRecommendations(movieId: any): Observable<any> {
    return this._HttpClient.get(
      `https://api.themoviedb.org/3/movie/${movieId}/recommendations`,
      {
        params: { language: 'en-US', page: '1' },
      }
    );
  }

  getSeriesRecommendations(seriesId: any): Observable<any> {
    return this._HttpClient.get(
      `https://api.themoviedb.org/3/tv/${seriesId}/recommendations`,
      {
        params: { language: 'en-US', page: '1' },
      }
    );
  }
}
