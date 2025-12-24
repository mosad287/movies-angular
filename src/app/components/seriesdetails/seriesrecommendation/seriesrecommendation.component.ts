import {
  Component,
  inject,
  OnInit,
  signal,
  WritableSignal,
} from '@angular/core';
import { Irecommendation } from '../../../core/interfaces/irecommendation';
import { RecommendationService } from '../../../core/services/recommendation.service';
import { ActivatedRoute } from '@angular/router';
import { LoadingComponent } from '../../../shared/loading/loading.component';
import { RecommendationComponent } from '../../../shared/recommendation/recommendation.component';

@Component({
  selector: 'app-seriesrecommendation',
  standalone: true,
  imports: [LoadingComponent, RecommendationComponent],
  templateUrl: './seriesrecommendation.component.html',
  styleUrl: './seriesrecommendation.component.css',
})
export class SeriesrecommendationComponent implements OnInit {
  loading: WritableSignal<boolean> = signal(false);

  recommendations: WritableSignal<Irecommendation[]> = signal([]);

  readonly _RecommendationService = inject(RecommendationService);
  readonly _ActivatedRoute = inject(ActivatedRoute);

  ngOnInit(): void {
    this._ActivatedRoute.paramMap.subscribe({
      next: (p) => {
        this.loading.set(true);

        this._RecommendationService
          .getSeriesRecommendations(p.get('id'))
          .subscribe({
            next: (res) => {
              this.recommendations.set(res.results);
              this.loading.set(false);
            },
            error: () => this.loading.set(false),
          });
      },
    });
  }
}
