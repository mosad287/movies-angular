import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class SeriesService {
  readonly _HttpClient = inject(HttpClient);

  popularSeries(page: number = 1): Observable<any> {
    return this._HttpClient.get(`https://api.themoviedb.org/3/tv/popular`, {
      params: { language: 'en-US', page },
    });
  }

  topRatedSeries(): Observable<any> {
    return this._HttpClient.get('https://api.themoviedb.org/3/tv/top_rated', {
      params: { language: 'en-US', page: '1' },
    });
  }
}
