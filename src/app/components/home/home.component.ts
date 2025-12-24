import { Component } from '@angular/core';
import { HomebuttonComponent } from './homebutton/homebutton.component';
import { MoviecarouselComponent } from './moviecarousel/moviecarousel.component';
import { SeriescarauselComponent } from './seriescarausel/seriescarausel.component';
import { HometopmoviesComponent } from './hometopmovies/hometopmovies.component';
import { HometopseriesComponent } from './hometopseries/hometopseries.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    HomebuttonComponent,
    MoviecarouselComponent,
    SeriescarauselComponent,
    HometopmoviesComponent,
    HometopseriesComponent,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {}
