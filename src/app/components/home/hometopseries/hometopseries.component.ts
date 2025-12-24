import {
  Component,
  inject,
  OnInit,
  signal,
  WritableSignal,
} from '@angular/core';
import { Iseries } from '../../../core/interfaces/iseries';
import { SeriesService } from '../../../core/services/series.service';
import { CardComponent } from '../../../shared/card/card.component';

@Component({
  selector: 'app-hometopseries',
  standalone: true,
  imports: [CardComponent],
  templateUrl: './hometopseries.component.html',
  styleUrl: './hometopseries.component.css',
})
export class HometopseriesComponent implements OnInit {
  topRatedSeries: WritableSignal<Iseries> = signal({} as Iseries);

  readonly _SeriesService = inject(SeriesService);

  ngOnInit(): void {
    this._SeriesService.topRatedSeries().subscribe({
      next: (res) => {
        this.topRatedSeries.set(res);
      },
    });
  }
}
