import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MediaService {
  readonly _HttpClient = inject(HttpClient);

  // movie media

  getMovieVideos(movieId: any): Observable<any> {
    return this._HttpClient.get(
      `https://api.themoviedb.org/3/movie/${movieId}/videos`,
      {
        params: { language: 'en-US' },
      }
    );
  }

  getMovieImages(movieId: any): Observable<any> {
    return this._HttpClient.get(
      `https://api.themoviedb.org/3/movie/${movieId}/images`
    );
  }

  // series media

  getSeriesVideos(seriesId: any): Observable<any> {
    return this._HttpClient.get(
      `https://api.themoviedb.org/3/tv/${seriesId}/videos`,
      {
        params: { language: 'en-US' },
      }
    );
  }

  getSeriesImages(seriesId: any): Observable<any> {
    return this._HttpClient.get(
      `https://api.themoviedb.org/3/tv/${seriesId}/images`
    );
  }
}
