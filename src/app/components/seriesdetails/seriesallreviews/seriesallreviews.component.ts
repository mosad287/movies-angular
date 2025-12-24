import {
  Component,
  inject,
  OnInit,
  signal,
  WritableSignal,
} from '@angular/core';
import { Irewview } from '../../../core/interfaces/review';
import { IDetails } from '../../../core/interfaces/idetails';
import { ReviewsService } from '../../../core/services/reviews.service';
import { DetailsService } from '../../../core/services/details.service';
import { ActivatedRoute } from '@angular/router';
import { AllreviewsComponent } from '../../../shared/allreviews/allreviews.component';

@Component({
  selector: 'app-seriesallreviews',
  standalone: true,
  imports: [AllreviewsComponent],
  templateUrl: './seriesallreviews.component.html',
  styleUrl: './seriesallreviews.component.css',
})
export class SeriesallreviewsComponent implements OnInit {
  reviews: WritableSignal<Irewview[]> = signal([]);
  details: WritableSignal<IDetails> = signal({} as IDetails);

  readonly _ReviewsService = inject(ReviewsService);
  readonly _DetailsService = inject(DetailsService);
  readonly _ActivatedRoute = inject(ActivatedRoute);

  ngOnInit(): void {
    this._ActivatedRoute.paramMap.subscribe({
      next: (p) => {
        this._DetailsService.seriesDetails(p.get('id')).subscribe({
          next: (res) => {
            this.details.set(res);
          },
        });

        this._ReviewsService.getSeriesReviews(p.get('id')).subscribe({
          next: (res) => {
            this.reviews.set(res.results);
          },
        });
      },
    });
  }
}
