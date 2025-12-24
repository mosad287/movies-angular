import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DetailsService {
  readonly _HttpClient = inject(HttpClient);

  // movie detials

  movieDetails(movieId: any): Observable<any> {
    return this._HttpClient.get(
      `https://api.themoviedb.org/3/movie/${movieId}`,
      {
        params: { language: 'en-US' },
      }
    );
  }

  // series detials

  seriesDetails(seriesId: any): Observable<any> {
    return this._HttpClient.get(`https://api.themoviedb.org/3/tv/${seriesId}`, {
      params: { language: 'en-US' },
    });
  }
}
