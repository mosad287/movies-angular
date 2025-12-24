import {
  Component,
  inject,
  OnInit,
  signal,
  WritableSignal,
} from '@angular/core';

import { ActivatedRoute } from '@angular/router';
import { IDetails } from '../../../core/interfaces/idetails';
import { LoadingComponent } from '../../../shared/loading/loading.component';
import { DetailsComponent } from '../../../shared/details/details.component';
import { CreditsService } from '../../../core/services/credits.service';
import { Icast, Icrew } from '../../../core/interfaces/credits';
import { DetailsService } from '../../../core/services/details.service';

@Component({
  selector: 'app-maindetails',
  standalone: true,
  imports: [LoadingComponent, DetailsComponent],
  templateUrl: './maindetails.component.html',
  styleUrl: './maindetails.component.css',
})
export class MaindetailsComponent implements OnInit {
  loading: WritableSignal<boolean> = signal(false);

  readonly DetailsService = inject(DetailsService);
  readonly _CreditsService = inject(CreditsService);
  readonly _ActivatedRoute = inject(ActivatedRoute);

  movieDetails: WritableSignal<IDetails> = signal({} as IDetails);
  cast: WritableSignal<Icast[]> = signal([]);
  crew: WritableSignal<Icrew[]> = signal([]);

  ngOnInit(): void {
    this._ActivatedRoute.paramMap.subscribe({
      next: (p) => {
        this.loading.set(true);
        this.DetailsService.movieDetails(p.get('id')).subscribe({
          next: (res) => {
            this.movieDetails.set(res);
            this.loading.set(false);
          },
          error: () => {
            this.loading.set(false);
          },
        });

        this._CreditsService.getMovieCredits(p.get('id')).subscribe({
          next: (res) => {
            this.cast.set(res.cast);
            this.crew.set(res.crew);
          },
          error: () => {
            this.loading.set(false);
          },
        });
      },
    });
  }
}
