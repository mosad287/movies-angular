import {
  Component,
  computed,
  inject,
  input,
  InputSignal,
  Signal,
  signal,
} from '@angular/core';
import { IDetails } from '../../core/interfaces/idetails';
import { imageUrl } from '../../core/environments/image.environment';
import { CommonModule, Location, NgStyle } from '@angular/common';
import { Icast, Icrew } from '../../core/interfaces/credits';
import { Router } from '@angular/router';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [NgStyle, CommonModule],
  templateUrl: './details.component.html',
  styleUrl: './details.component.css',
})
export class DetailsComponent {
  imagePath = imageUrl;

  details: InputSignal<IDetails> = input.required();
  cast: InputSignal<Icast[]> = input.required();
  crew: InputSignal<Icrew[]> = input.required();
  type: InputSignal<string> = input.required();

  actingOne: Signal<string> = computed(() => this.cast()[0]?.name);
  actingTwo: Signal<string> = computed(() => this.cast()[1]?.name);

  productions: Signal<Icrew[]> = computed(() =>
    this.crew().filter((production) => {
      return production.known_for_department == 'Production';
    })
  );

  directing: Signal<Icrew[]> = computed(() =>
    this.crew().filter((direct) => {
      return direct.known_for_department == 'Directing';
    })
  );

  readonly _Location = inject(Location);
  readonly router = inject(Router);

  goBack() {
    if (window.history.length > 1) {
      this._Location.back();
    } else {
      this.router.navigate(['/']);
    }
  }

  hundelError(event: any) {
    event.target.src = './assets/photos/notfound.jpg';
  }
}
