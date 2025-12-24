import {
  Component,
  effect,
  inject,
  signal,
  WritableSignal,
} from '@angular/core';
import { Iseries } from '../../core/interfaces/iseries';
import { SeriesService } from '../../core/services/series.service';
import { CardComponent } from '../../shared/card/card.component';
import { LoadingComponent } from '../../shared/loading/loading.component';

@Component({
  selector: 'app-series',
  standalone: true,
  imports: [CardComponent, LoadingComponent],
  templateUrl: './series.component.html',
  styleUrl: './series.component.css',
})
export class SeriesComponent {
  popularSeries: WritableSignal<Iseries> = signal({} as Iseries);
  seriesPage: WritableSignal<number> = signal(1);
  loading: WritableSignal<boolean> = signal(false);

  readonly _SeriesService = inject(SeriesService);

  constructor() {
    effect(
      () => {
        this.loading.set(true);
        this._SeriesService.popularSeries(this.seriesPage()).subscribe({
          next: (res) => {
            this.popularSeries.set(res);
            this.loading.set(false);
          },
          error: () => {
            this.loading.set(false);
          },
        });
      },
      { allowSignalWrites: true }
    );
  }
}
