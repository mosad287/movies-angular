import {
  Component,
  computed,
  inject,
  OnInit,
  Signal,
  signal,
  WritableSignal,
} from '@angular/core';
import { DetailsService } from '../../../core/services/details.service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { IDetails, Season } from '../../../core/interfaces/idetails';
import { imageUrl } from '../../../core/environments/image.environment';
import { LoadingComponent } from '../../../shared/loading/loading.component';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-lastseason',
  standalone: true,
  imports: [LoadingComponent, DatePipe, RouterLink],
  templateUrl: './lastseason.component.html',
  styleUrl: './lastseason.component.css',
})
export class LastseasonComponent implements OnInit {
  path = imageUrl;

  loading: WritableSignal<boolean> = signal(false);
  details: WritableSignal<IDetails> = signal({} as IDetails);

  id: WritableSignal<any> = signal(0);
  name: WritableSignal<any> = signal('');

  lastSeason: Signal<Season> = computed(
    () => this.details().seasons[this.details().seasons.length - 1]
  );

  readonly _DetailsService = inject(DetailsService);
  readonly _ActivatedRoute = inject(ActivatedRoute);

  ngOnInit(): void {
    this._ActivatedRoute.paramMap.subscribe({
      next: (p) => {
        this.id.set(p.get('id'));
        this.name.set(p.get('name'));

        this.loading.set(true);
        this._DetailsService.seriesDetails(p.get('id')).subscribe({
          next: (res) => {
            this.details.set(res);
            this.loading.set(false);
          },
          error: () => this.loading.set(false),
        });
      },
    });
  }

  hundelError(event: any) {
    event.target.src = './assets/photos/notfound.jpg';
  }
}
