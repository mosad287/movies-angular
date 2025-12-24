import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { NotfoundComponent } from './components/notfound/notfound.component';
import { MoviesdetailsComponent } from './components/moviesdetails/moviesdetails.component';
import { SeriesdetailsComponent } from './components/seriesdetails/seriesdetails.component';

export const routes: Routes = [
  // all pages
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  {
    path: 'movies',
    loadComponent: () =>
      import('./components/movies/movies.component').then(
        (c) => c.MoviesComponent
      ),
  },
  {
    path: 'series',
    loadComponent: () =>
      import('./components/series/series.component').then(
        (c) => c.SeriesComponent
      ),
  },
  {
    path: 'contact',
    loadComponent: () =>
      import('./components/contact/contact.component').then(
        (c) => c.ContactComponent
      ),
  },
  {
    path: 'person/:id/name/:name',
    loadComponent: () =>
      import('./components/person/person.component').then(
        (c) => c.PersonComponent
      ),
  },

  // movies details

  {
    path: 'movie/:id/name/:name',
    component: MoviesdetailsComponent,
  },
  {
    path: 'movie/:id/name/:name/cast',
    loadComponent: () =>
      import(
        './components/moviesdetails/movieallcast/movieallcast.component'
      ).then((c) => c.MovieallcastComponent),
  },
  {
    path: 'movie/:id/name/:name/reviews',
    loadComponent: () =>
      import(
        './components/moviesdetails/movieallreviews/movieallreviews.component'
      ).then((c) => c.MovieallreviewsComponent),
  },

  // series details

  {
    path: 'series/:id/name/:name',
    component: SeriesdetailsComponent,
  },
  {
    path: 'series/:id/name/:name/cast',
    loadComponent: () =>
      import(
        './components/seriesdetails/seriesallcast/seriesallcast.component'
      ).then((c) => c.SeriesallcastComponent),
  },
  {
    path: 'series/:id/name/:name/seasons',
    loadComponent: () =>
      import('./components/seriesdetails/allseasons/allseasons.component').then(
        (c) => c.AllseasonsComponent
      ),
  },
  {
    path: 'series/:id/name/:name/reviews',
    loadComponent: () =>
      import(
        './components/seriesdetails/seriesallreviews/seriesallreviews.component'
      ).then((c) => c.SeriesallreviewsComponent),
  },
  {
    path: 'series/:id/name/:name/videos',
    loadComponent: () =>
      import(
        './components/seriesdetails/seriesallvideos/seriesallvideos.component'
      ).then((c) => c.SeriesallvideosComponent),
  },

  // not found

  { path: '**', component: NotfoundComponent },
];
