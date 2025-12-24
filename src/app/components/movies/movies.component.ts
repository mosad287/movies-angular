import {
  Component,
  effect,
  inject,
  signal,
  WritableSignal,
} from '@angular/core';
import { Imovies } from '../../core/interfaces/imovies';
import { MoviesService } from '../../core/services/movies.service';
import { CardComponent } from '../../shared/card/card.component';
import { LoadingComponent } from '../../shared/loading/loading.component';

@Component({
  selector: 'app-movies',
  standalone: true,
  imports: [CardComponent, LoadingComponent],
  templateUrl: './movies.component.html',
  styleUrl: './movies.component.css',
})
export class MoviesComponent {
  popularMovies: WritableSignal<Imovies> = signal({} as Imovies);
  moviePage: WritableSignal<number> = signal(1);
  loading: WritableSignal<boolean> = signal(false);

  readonly _MoviesService = inject(MoviesService);

  constructor() {
    effect(
      () => {
        this.loading.set(true);
        this._MoviesService.popularMpvies(this.moviePage()).subscribe({
          next: (res) => {
            this.popularMovies.set(res);
            this.loading.set(false);
          },
          error: (err) => {
            this.loading.set(false);
          },
        });
      },
      { allowSignalWrites: true }
    );
  }
}
