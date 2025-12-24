import {
  Component,
  computed,
  inject,
  input,
  InputSignal,
  Signal,
  signal,
  WritableSignal,
} from '@angular/core';
import { Irewview } from '../../core/interfaces/review';
import { IDetails } from '../../core/interfaces/idetails';
import { DatePipe, Location } from '@angular/common';
import { imageUrl } from '../../core/environments/image.environment';

@Component({
  selector: 'app-allreviews',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './allreviews.component.html',
  styleUrl: './allreviews.component.css',
})
export class AllreviewsComponent {
  path = imageUrl;

  type: InputSignal<string> = input.required();
  reviews: InputSignal<Irewview[]> = input.required();
  details: InputSignal<IDetails> = input.required();

  readonly _Location = inject(Location);

  check: WritableSignal<boolean> = signal(true);
}
