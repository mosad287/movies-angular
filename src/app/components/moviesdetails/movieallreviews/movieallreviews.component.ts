import { Component, inject, signal, WritableSignal } from '@angular/core';
import { Irewview } from '../../../core/interfaces/review';
import { ReviewsService } from '../../../core/services/reviews.service';
import { ActivatedRoute } from '@angular/router';
import { DetailsService } from '../../../core/services/details.service';
import { IDetails } from '../../../core/interfaces/idetails';
import { AllreviewsComponent } from '../../../shared/allreviews/allreviews.component';

@Component({
  selector: 'app-movieallreviews',
  standalone: true,
  imports: [AllreviewsComponent],
  templateUrl: './movieallreviews.component.html',
  styleUrl: './movieallreviews.component.css',
})
export class MovieallreviewsComponent {
  reviews: WritableSignal<Irewview[]> = signal([]);
  details: WritableSignal<IDetails> = signal({} as IDetails);

  readonly _ReviewsService = inject(ReviewsService);
  readonly _DetailsService = inject(DetailsService);
  readonly _ActivatedRoute = inject(ActivatedRoute);

  ngOnInit(): void {
    this._ActivatedRoute.paramMap.subscribe({
      next: (p) => {
        this._DetailsService.movieDetails(p.get('id')).subscribe({
          next: (res) => {
            this.details.set(res);
          },
        });

        this._ReviewsService.getMovieReviews(p.get('id')).subscribe({
          next: (res) => {
            this.reviews.set(res.results);
          },
        });
      },
    });
  }
}
