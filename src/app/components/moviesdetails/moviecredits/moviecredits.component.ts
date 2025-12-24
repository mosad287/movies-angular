import {
  Component,
  inject,
  OnInit,
  signal,
  WritableSignal,
} from '@angular/core';
import { LoadingComponent } from '../../../shared/loading/loading.component';
import { CreditsComponent } from '../../../shared/credits/credits.component';
import { CreditsService } from '../../../core/services/credits.service';
import { Icast, Icrew } from '../../../core/interfaces/credits';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-moviecredits',
  standalone: true,
  imports: [LoadingComponent, CreditsComponent],
  templateUrl: './moviecredits.component.html',
  styleUrl: './moviecredits.component.css',
})
export class MoviecreditsComponent implements OnInit {
  loading: WritableSignal<boolean> = signal(false);

  cast: WritableSignal<Icast[]> = signal([]);

  readonly _CreditsService = inject(CreditsService);
  readonly _ActivatedRoute = inject(ActivatedRoute);

  ngOnInit(): void {
    this._ActivatedRoute.paramMap.subscribe({
      next: (p) => {
        this.loading.set(true);

        this._CreditsService.getMovieCredits(p.get('id')).subscribe({
          next: (res) => {
            this.cast.set(res.cast);
            this.loading.set(false);
          },

          error: () => this.loading.set(false),
        });
      },
    });
  }
}
