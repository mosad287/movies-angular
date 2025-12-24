import { Component } from '@angular/core';
import { MaindetailsComponent } from './maindetails/maindetails.component';
import { MoviesidedetailsComponent } from './moviesidedetails/moviesidedetails.component';
import { MoviecreditsComponent } from './moviecredits/moviecredits.component';
import { MoviereviewComponent } from './moviereview/moviereview.component';
import { MoviemediaComponent } from './moviemedia/moviemedia.component';
import { MovierecommendationComponent } from './movierecommendation/movierecommendation.component';

@Component({
  selector: 'app-moviesdetails',
  standalone: true,
  imports: [
    MaindetailsComponent,
    MoviesidedetailsComponent,
    MoviecreditsComponent,
    MoviereviewComponent,
    MoviemediaComponent,
    MovierecommendationComponent,
  ],
  templateUrl: './moviesdetails.component.html',
  styleUrl: './moviesdetails.component.css',
})
export class MoviesdetailsComponent {}
