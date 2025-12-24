import { Component } from '@angular/core';
import { MainseriesdetailsComponent } from './mainseriesdetails/mainseriesdetails.component';
import { SeriessidedetailsComponent } from './seriessidedetails/seriessidedetails.component';
import { SeriescreditsComponent } from './seriescredits/seriescredits.component';
import { LastseasonComponent } from './lastseason/lastseason.component';
import { SeriesreviewComponent } from './seriesreview/seriesreview.component';
import { SeriesmediaComponent } from './seriesmedia/seriesmedia.component';
import { SeriesrecommendationComponent } from './seriesrecommendation/seriesrecommendation.component';

@Component({
  selector: 'app-seriesdetails',
  standalone: true,
  imports: [
    MainseriesdetailsComponent,
    SeriessidedetailsComponent,
    SeriescreditsComponent,
    LastseasonComponent,
    SeriesreviewComponent,
    SeriesmediaComponent,
    SeriesrecommendationComponent,
  ],
  templateUrl: './seriesdetails.component.html',
  styleUrl: './seriesdetails.component.css',
})
export class SeriesdetailsComponent {}
