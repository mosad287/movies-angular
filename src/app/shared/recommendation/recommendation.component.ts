import { Component, input, InputSignal } from '@angular/core';
import { imageUrl } from '../../core/environments/image.environment';
import { Irecommendation } from '../../core/interfaces/irecommendation';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-recommendation',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './recommendation.component.html',
  styleUrl: './recommendation.component.css',
})
export class RecommendationComponent {
  path = imageUrl;

  type: InputSignal<string> = input.required();
  recommendations: InputSignal<Irecommendation[]> = input.required();

  hundelError(event: any) {
    event.target.src = './assets/photos/notfound.jpg';
  }
}
