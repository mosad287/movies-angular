import {
  Component,
  inject,
  OnInit,
  signal,
  WritableSignal,
} from '@angular/core';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { MoviesService } from '../../../core/services/movies.service';
import { Imovies } from '../../../core/interfaces/imovies';
import { imageUrl } from '../../../core/environments/image.environment';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-moviecarousel',
  standalone: true,
  imports: [CarouselModule, RouterLink],
  templateUrl: './moviecarousel.component.html',
  styleUrl: './moviecarousel.component.css',
})
export class MoviecarouselComponent implements OnInit {
  popularMovies: WritableSignal<Imovies | null> = signal(null);
  Url: string = imageUrl;

  readonly _MoviesService = inject(MoviesService);

  customOptions: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: false,
    dots: false,
    navSpeed: 700,
    navText: ['', ''],
    responsive: {
      0: {
        items: 1,
      },
      500: {
        items: 2,
      },
      740: {
        items: 3,
      },
      940: {
        items: 4,
      },
    },
    nav: true,
  };

  ngOnInit(): void {
    this._MoviesService.popularMpvies().subscribe({
      next: (res) => {
        this.popularMovies.set(res);
      },
    });
  }
}
