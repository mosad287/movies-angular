import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ExternalidsService {
  readonly _HttpClient = inject(HttpClient);

  // movie externalids
  getMovieExternalIDs(movieId: any): Observable<any> {
    return this._HttpClient.get(
      `https://api.themoviedb.org/3/movie/${movieId}/external_ids`
    );
  }

  // series externalids
  getseriesExternalIDs(seriesId: any): Observable<any> {
    return this._HttpClient.get(
      `https://api.themoviedb.org/3/tv/${seriesId}/external_ids`
    );
  }
}
