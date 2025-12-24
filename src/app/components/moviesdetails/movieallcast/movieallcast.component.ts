import {
  Component,
  inject,
  OnInit,
  signal,
  WritableSignal,
} from '@angular/core';
import { DetailsService } from '../../../core/services/details.service';
import { CreditsService } from '../../../core/services/credits.service';
import { Location } from '@angular/common';
import { Icast, Icrew } from '../../../core/interfaces/credits';
import { IDetails } from '../../../core/interfaces/idetails';
import { ActivatedRoute } from '@angular/router';
import { AllcastComponent } from '../../../shared/allcast/allcast.component';

@Component({
  selector: 'app-movieallcast',
  standalone: true,
  imports: [AllcastComponent],
  templateUrl: './movieallcast.component.html',
  styleUrl: './movieallcast.component.css',
})
export class MovieallcastComponent implements OnInit {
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
        this._DetailsService.movieDetails(p.get('id')).subscribe({
          next: (res) => {
            this.details.set(res);
          },
        });

        this._CreditsService.getMovieCredits(p.get('id')).subscribe({
          next: (res) => {
            this.cast.set(res.cast);
            this.crew.set(res.crew);
          },
        });
      },
    });
  }
}
