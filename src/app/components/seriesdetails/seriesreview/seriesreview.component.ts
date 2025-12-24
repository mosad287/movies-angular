import {
  Component,
  inject,
  OnInit,
  signal,
  WritableSignal,
} from '@angular/core';
import { Irewview } from '../../../core/interfaces/review';
import { ReviewsService } from '../../../core/services/reviews.service';
import { ActivatedRoute } from '@angular/router';
import { LoadingComponent } from '../../../shared/loading/loading.component';
import { ReviewComponent } from '../../../shared/review/review.component';

@Component({
  selector: 'app-seriesreview',
  standalone: true,
  imports: [LoadingComponent, ReviewComponent],
  templateUrl: './seriesreview.component.html',
  styleUrl: './seriesreview.component.css',
})
export class SeriesreviewComponent implements OnInit {
  loading: WritableSignal<boolean> = signal(false);
  reviews: WritableSignal<Irewview[]> = signal([]);

  readonly _ReviewsService = inject(ReviewsService);
  readonly _ActivatedRoute = inject(ActivatedRoute);

  ngOnInit(): void {
    this._ActivatedRoute.paramMap.subscribe({
      next: (p) => {
        this.loading.set(true);
        this._ReviewsService.getSeriesReviews(p.get('id')).subscribe({
          next: (res) => {
            this.reviews.set(res.results);
            this.loading.set(false);
          },

          error: () => this.loading.set(false),
        });
      },
    });
  }
}
