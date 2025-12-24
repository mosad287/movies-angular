import {
  Component,
  computed,
  inject,
  input,
  InputSignal,
  Signal,
} from '@angular/core';
import { imageUrl } from '../../core/environments/image.environment';
import { NgClass } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [NgClass],
  templateUrl: './card.component.html',
  styleUrl: './card.component.css',
})
export class CardComponent {
  readonly _Router = inject(Router);

  Url = imageUrl;

  image: InputSignal<string> = input('');
  title: InputSignal<string> = input('');
  rate: InputSignal<number> = input.required();
  id: InputSignal<number> = input.required();
  type: InputSignal<string> = input.required();

  stars: Signal<number> = computed(() => {
    return Math.floor(this.rate()) / 2;
  });

  hundelNavigate(): void {
    if (this.type() === 'movie') {
      this._Router.navigate(['/movie', this.id(), 'name', this.title()]);
    } else {
      this._Router.navigate(['/series', this.id(), 'name', this.title()]);
    }
  }

  hundelError(event: any) {
    event.target.src = './assets/photos/notfound.jpg';
  }
}
