import {
  Component,
  inject,
  OnInit,
  signal,
  WritableSignal,
} from '@angular/core';
import { Icast } from '../../../core/interfaces/credits';
import { ActivatedRoute } from '@angular/router';
import { CreditsService } from '../../../core/services/credits.service';
import { LoadingComponent } from '../../../shared/loading/loading.component';
import { CreditsComponent } from '../../../shared/credits/credits.component';

@Component({
  selector: 'app-seriescredits',
  standalone: true,
  imports: [LoadingComponent, CreditsComponent],
  templateUrl: './seriescredits.component.html',
  styleUrl: './seriescredits.component.css',
})
export class SeriescreditsComponent implements OnInit {
  loading: WritableSignal<boolean> = signal(false);

  cast: WritableSignal<Icast[]> = signal([]);

  readonly _CreditsService = inject(CreditsService);
  readonly _ActivatedRoute = inject(ActivatedRoute);

  ngOnInit(): void {
    this._ActivatedRoute.paramMap.subscribe({
      next: (p) => {
        this.loading.set(true);

        this._CreditsService.getseriesCredits(p.get('id')).subscribe({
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
