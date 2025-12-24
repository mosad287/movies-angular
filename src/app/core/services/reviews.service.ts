import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ReviewsService {
  readonly _HttpClient = inject(HttpClient);

  getMovieReviews(movieId: any): Observable<any> {
    return this._HttpClient.get(
      `https://api.themoviedb.org/3/movie/${movieId}/reviews`,
      {
        params: { language: 'en-US', page: '1' },
      }
    );
  }

  getSeriesReviews(seriesId: any): Observable<any> {
    return this._HttpClient.get(
      `https://api.themoviedb.org/3/tv/${seriesId}/reviews`,
      {
        params: { language: 'en-US', page: '1' },
      }
    );
  }
}
