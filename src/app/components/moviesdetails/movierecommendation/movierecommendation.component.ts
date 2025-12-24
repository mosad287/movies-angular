import {
  Component,
  inject,
  OnInit,
  signal,
  WritableSignal,
} from '@angular/core';
import { RecommendationService } from '../../../core/services/recommendation.service';
import { ActivatedRoute } from '@angular/router';
import { Irecommendation } from '../../../core/interfaces/irecommendation';
import { RecommendationComponent } from '../../../shared/recommendation/recommendation.component';
import { LoadingComponent } from '../../../shared/loading/loading.component';

@Component({
  selector: 'app-movierecommendation',
  standalone: true,
  imports: [RecommendationComponent, LoadingComponent],
  templateUrl: './movierecommendation.component.html',
  styleUrl: './movierecommendation.component.css',
})
export class MovierecommendationComponent implements OnInit {
  loading: WritableSignal<boolean> = signal(false);

  recommendations: WritableSignal<Irecommendation[]> = signal([]);

  readonly _RecommendationService = inject(RecommendationService);
  readonly _ActivatedRoute = inject(ActivatedRoute);

  ngOnInit(): void {
    this._ActivatedRoute.paramMap.subscribe({
      next: (p) => {
        this.loading.set(true);

        this._RecommendationService
          .getMovieRecommendations(p.get('id'))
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
