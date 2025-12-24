import {
  Component,
  computed,
  inject,
  input,
  InputSignal,
  OnInit,
  signal,
  Signal,
  WritableSignal,
} from '@angular/core';
import { Irewview } from '../../core/interfaces/review';
import { DatePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-review',
  standalone: true,
  imports: [DatePipe, RouterLink],
  templateUrl: './review.component.html',
  styleUrl: './review.component.css',
})
export class ReviewComponent implements OnInit {
  type: InputSignal<string> = input.required();
  reviews: InputSignal<Irewview[]> = input.required();

  readonly _ActivatedRoute = inject(ActivatedRoute);

  check: WritableSignal<boolean> = signal(true);
  id: WritableSignal<any> = signal(0);
  name: WritableSignal<any> = signal('');

  review: Signal<Irewview> = computed(() => this.reviews()[0]);

  hundelContent: Signal<string> = computed(() => {
    if (this.check()) {
      return this.review().content.split(' ', 15).join(' ');
    } else {
      return this.review().content;
    }
  });

  ngOnInit(): void {
    this._ActivatedRoute.paramMap.subscribe({
      next: (p) => {
        this.id.set(p.get('id'));
        this.name.set(p.get('name'));
      },
    });
  }
}
