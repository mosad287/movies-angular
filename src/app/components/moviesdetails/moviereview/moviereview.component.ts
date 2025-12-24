import {
  Component,
  inject,
  OnInit,
  signal,
  WritableSignal,
} from '@angular/core';
import { ReviewsService } from '../../../core/services/reviews.service';
import { ActivatedRoute } from '@angular/router';
import { LoadingComponent } from '../../../shared/loading/loading.component';
import { ReviewComponent } from '../../../shared/review/review.component';
import { Irewview } from '../../../core/interfaces/review';

@Component({
  selector: 'app-moviereview',
  standalone: true,
  imports: [LoadingComponent, ReviewComponent],
  templateUrl: './moviereview.component.html',
  styleUrl: './moviereview.component.css',
})
export class MoviereviewComponent implements OnInit {
  loading: WritableSignal<boolean> = signal(false);
  reviews: WritableSignal<Irewview[]> = signal([]);

  readonly _ReviewsService = inject(ReviewsService);
  readonly _ActivatedRoute = inject(ActivatedRoute);

  ngOnInit(): void {
    this._ActivatedRoute.paramMap.subscribe({
      next: (p) => {
        this.loading.set(true);
        this._ReviewsService.getMovieReviews(p.get('id')).subscribe({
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
