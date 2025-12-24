import {
  Component,
  inject,
  OnInit,
  signal,
  WritableSignal,
} from '@angular/core';
import { SeriesService } from '../../../core/services/series.service';
import { imageUrl } from '../../../core/environments/image.environment';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { Iseries } from '../../../core/interfaces/iseries';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-seriescarausel',
  standalone: true,
  imports: [CarouselModule, RouterLink],
  templateUrl: './seriescarausel.component.html',
  styleUrl: './seriescarausel.component.css',
})
export class SeriescarauselComponent implements OnInit {
  popularSeries: WritableSignal<Iseries | null> = signal(null);

  readonly _SeriesService = inject(SeriesService);

  Url: string = imageUrl;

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
    this._SeriesService.popularSeries().subscribe({
      next: (res) => {
        this.popularSeries.set(res);
      },
    });
  }
}
