import {
  Component,
  inject,
  OnInit,
  signal,
  WritableSignal,
} from '@angular/core';
import { DetailsService } from '../../../core/services/details.service';
import { KeywordsService } from '../../../core/services/keywords.service';
import { ActivatedRoute } from '@angular/router';
import { IDetails } from '../../../core/interfaces/idetails';
import { ExternalidsService } from '../../../core/services/externalids.service';

@Component({
  selector: 'app-moviesidedetails',
  standalone: true,
  imports: [],
  templateUrl: './moviesidedetails.component.html',
  styleUrl: './moviesidedetails.component.css',
})
export class MoviesidedetailsComponent implements OnInit {
  loading: WritableSignal<boolean> = signal(false);

  movieDetails: WritableSignal<IDetails> = signal({} as IDetails);
  movieKeywords: WritableSignal<any> = signal([]);
  externalIDs: WritableSignal<any> = signal({});

  readonly _ActivatedRoute = inject(ActivatedRoute);
  readonly _DetailsService = inject(DetailsService);
  readonly _KeywordsService = inject(KeywordsService);
  readonly _ExternalidsService = inject(ExternalidsService);

  ngOnInit(): void {
    this._ActivatedRoute.paramMap.subscribe({
      next: (p) => {
        this.loading.set(true);

        this._DetailsService.movieDetails(p.get('id')).subscribe({
          next: (res) => {
            this.movieDetails.set(res);
            this.loading.set(false);
          },
          error: () => this.loading.set(false),
        });

        this._KeywordsService.getMovieKeywords(p.get('id')).subscribe({
          next: (res) => {
            this.movieKeywords.set(res.keywords);
            this.loading.set(false);
          },
          error: () => this.loading.set(false),
        });

        this._ExternalidsService.getMovieExternalIDs(p.get('id')).subscribe({
          next: (res) => {
            this.externalIDs.set(res);
          },
          error: () => this.loading.set(false),
        });
      },
    });
  }

  window(path: string) {
    window.location.href = path;
  }
}
