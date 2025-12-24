import {
  Component,
  computed,
  effect,
  inject,
  input,
  InputSignal,
  OnInit,
  Signal,
} from '@angular/core';
import { IDetails } from '../../core/interfaces/idetails';
import { Icast, Icrew } from '../../core/interfaces/credits';
import { imageUrl } from '../../core/environments/image.environment';
import { DatePipe, Location } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-allcast',
  standalone: true,
  imports: [DatePipe, RouterLink],
  templateUrl: './allcast.component.html',
  styleUrl: './allcast.component.css',
})
export class AllcastComponent {
  path = imageUrl;

  readonly _Location = inject(Location);

  type: InputSignal<string> = input.required();
  details: InputSignal<IDetails> = input.required();
  cast: InputSignal<Icast[]> = input.required();
  crew: InputSignal<Icrew[]> = input.required();

  direction: Signal<Icrew[]> = computed(() => {
    return this.crew().filter((item) => {
      return item.department === 'Directing';
    });
  });

  production: Signal<Icrew[]> = computed(() => {
    return this.crew().filter((item) => {
      return item.department === 'Production';
    });
  });

  writings: Signal<Icrew[]> = computed(() => {
    return this.crew().filter((item) => {
      return item.department === 'Writing';
    });
  });

  otherCrew: Signal<Icrew[]> = computed(() => {
    return this.crew().filter((item) => {
      return (
        item.department !== 'Directing' &&
        item.department !== 'Directing' &&
        item.department !== 'Writing'
      );
    });
  });

  hundelError(event: any) {
    event.target.src = './assets/photos/profile.jpg';
  }
}
