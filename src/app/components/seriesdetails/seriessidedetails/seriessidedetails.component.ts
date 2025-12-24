import {
  Component,
  inject,
  OnInit,
  signal,
  WritableSignal,
} from '@angular/core';
import { IDetails } from '../../../core/interfaces/idetails';
import { ActivatedRoute } from '@angular/router';
import { DetailsService } from '../../../core/services/details.service';
import { KeywordsService } from '../../../core/services/keywords.service';
import { ExternalidsService } from '../../../core/services/externalids.service';

@Component({
  selector: 'app-seriessidedetails',
  standalone: true,
  imports: [],
  templateUrl: './seriessidedetails.component.html',
  styleUrl: './seriessidedetails.component.css',
})
export class SeriessidedetailsComponent implements OnInit {
  loading: WritableSignal<boolean> = signal(false);

  seriesDetails: WritableSignal<IDetails> = signal({} as IDetails);
  seriesKeywords: WritableSignal<any> = signal([]);
  externalIDs: WritableSignal<any> = signal({});

  readonly _ActivatedRoute = inject(ActivatedRoute);
  readonly _DetailsService = inject(DetailsService);
  readonly _KeywordsService = inject(KeywordsService);
  readonly _ExternalidsService = inject(ExternalidsService);

  ngOnInit(): void {
    this._ActivatedRoute.paramMap.subscribe({
      next: (p) => {
        this.loading.set(true);

        this._DetailsService.seriesDetails(p.get('id')).subscribe({
          next: (res) => {
            this.seriesDetails.set(res);
            this.loading.set(false);
          },
          error: () => this.loading.set(false),
        });

        this._KeywordsService.getSeriesKeywords(p.get('id')).subscribe({
          next: (res) => {
            this.seriesKeywords.set(res.results);
            this.loading.set(false);
          },
          error: () => this.loading.set(false),
        });

        this._ExternalidsService.getseriesExternalIDs(p.get('id')).subscribe({
          next: (res) => {
            this.externalIDs.set(res);
          },
          error: () => this.loading.set(false),
        });
      },
    });
  }

  window(path: string) {
    window.location.href = path;
  }
}
