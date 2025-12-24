import {
  Component,
  inject,
  OnInit,
  signal,
  WritableSignal,
} from '@angular/core';
import { DetailsService } from '../../../core/services/details.service';
import { CreditsService } from '../../../core/services/credits.service';
import { ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';
import { IDetails } from '../../../core/interfaces/idetails';
import { Icast, Icrew } from '../../../core/interfaces/credits';
import { AllcastComponent } from '../../../shared/allcast/allcast.component';

@Component({
  selector: 'app-seriesallcast',
  standalone: true,
  imports: [AllcastComponent],
  templateUrl: './seriesallcast.component.html',
  styleUrl: './seriesallcast.component.css',
})
export class SeriesallcastComponent implements OnInit {
  readonly _DetailsService = inject(DetailsService);
  readonly _CreditsService = inject(CreditsService);
  readonly _ActivatedRoute = inject(ActivatedRoute);
  readonly _Location = inject(Location);

  details: WritableSignal<IDetails> = signal({} as IDetails);
  cast: WritableSignal<Icast[]> = signal([]);
  crew: WritableSignal<Icrew[]> = signal([]);

  ngOnInit(): void {
    this._ActivatedRoute.paramMap.subscribe({
      next: (p) => {
        this._DetailsService.seriesDetails(p.get('id')).subscribe({
          next: (res) => {
            this.details.set(res);
          },
        });

        this._CreditsService.getseriesCredits(p.get('id')).subscribe({
          next: (res) => {
            this.cast.set(res.cast);
            this.crew.set(res.crew);
          },
        });
      },
    });
  }
}
