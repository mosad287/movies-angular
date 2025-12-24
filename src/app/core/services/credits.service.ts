import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CreditsService {
  readonly _HttpClient = inject(HttpClient);

  // movie credits
  getMovieCredits(movieId: any): Observable<any> {
    return this._HttpClient.get(
      `https://api.themoviedb.org/3/movie/${movieId}/credits`,
      {
        params: { language: 'en-US' },
      }
    );
  }

  // series credits
  getseriesCredits(seriesId: any): Observable<any> {
    return this._HttpClient.get(
      `https://api.themoviedb.org/3/tv/${seriesId}/credits`,
      {
        params: { language: 'en-US' },
      }
    );
  }
}
