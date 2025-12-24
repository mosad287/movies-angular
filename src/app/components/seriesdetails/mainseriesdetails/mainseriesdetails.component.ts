import {
  Component,
  inject,
  OnInit,
  signal,
  WritableSignal,
} from '@angular/core';
import { IDetails } from '../../../core/interfaces/idetails';
import { Icast, Icrew } from '../../../core/interfaces/credits';
import { DetailsService } from '../../../core/services/details.service';
import { CreditsService } from '../../../core/services/credits.service';
import { ActivatedRoute } from '@angular/router';
import { LoadingComponent } from '../../../shared/loading/loading.component';
import { DetailsComponent } from '../../../shared/details/details.component';

@Component({
  selector: 'app-mainseriesdetails',
  standalone: true,
  imports: [LoadingComponent, DetailsComponent],
  templateUrl: './mainseriesdetails.component.html',
  styleUrl: './mainseriesdetails.component.css',
})
export class MainseriesdetailsComponent implements OnInit {
  loading: WritableSignal<boolean> = signal(false);

  readonly _DetailsService = inject(DetailsService);
  readonly _CreditsService = inject(CreditsService);
  readonly _ActivatedRoute = inject(ActivatedRoute);

  seriesDetails: WritableSignal<IDetails> = signal({} as IDetails);
  cast: WritableSignal<Icast[]> = signal([]);
  crew: WritableSignal<Icrew[]> = signal([]);

  ngOnInit(): void {
    this._ActivatedRoute.paramMap.subscribe({
      next: (p) => {
        this.loading.set(true);
        this._DetailsService.seriesDetails(p.get('id')).subscribe({
          next: (res) => {
            this.seriesDetails.set(res);
            this.loading.set(false);
          },
          error: () => {
            this.loading.set(false);
          },
        });

        this._CreditsService.getseriesCredits(p.get('id')).subscribe({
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
