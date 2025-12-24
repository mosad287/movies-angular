import {
  Component,
  inject,
  OnInit,
  signal,
  WritableSignal,
} from '@angular/core';
import { CardComponent } from '../../../shared/card/card.component';
import { MoviesService } from '../../../core/services/movies.service';
import { Imovies } from '../../../core/interfaces/imovies';

@Component({
  selector: 'app-hometopmovies',
  standalone: true,
  imports: [CardComponent],
  templateUrl: './hometopmovies.component.html',
  styleUrl: './hometopmovies.component.css',
})
export class HometopmoviesComponent implements OnInit {
  topRatedMovies: WritableSignal<Imovies> = signal({} as Imovies);

  readonly _MoviesService = inject(MoviesService);

  ngOnInit(): void {
    this._MoviesService.topRatedMovies().subscribe({
      next: (res) => {
        this.topRatedMovies.set(res);
      },
    });
  }
}
