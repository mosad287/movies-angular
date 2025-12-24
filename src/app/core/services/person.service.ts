import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PersonService {
  readonly _HttpClient = inject(HttpClient);

  getPersonDetails(personId: any): Observable<any> {
    return this._HttpClient.get(
      `https://api.themoviedb.org/3/person/${personId}`,
      {
        params: { language: 'en-US' },
      }
    );
  }

  getPersonExternalIDs(personId: any): Observable<any> {
    return this._HttpClient.get(
      `https://api.themoviedb.org/3/person/${personId}/external_ids`
    );
  }

  getPersonKnownfor(name: any): Observable<any> {
    return this._HttpClient.get('https://api.themoviedb.org/3/search/person', {
      params: {
        query: name,
        include_adult: 'false',
        language: 'en-US',
        page: '1',
      },
    });
  }
}
