import {
  Component,
  inject,
  input,
  InputSignal,
  OnInit,
  signal,
  WritableSignal,
} from '@angular/core';
import { Icast } from '../../core/interfaces/credits';
import { imageUrl } from '../../core/environments/image.environment';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-credits',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './credits.component.html',
  styleUrl: './credits.component.css',
})
export class CreditsComponent implements OnInit {
  path = imageUrl;

  type: InputSignal<string> = input.required();
  cast: InputSignal<Icast[]> = input.required();

  id: WritableSignal<any> = signal(0);
  name: WritableSignal<any> = signal('');

  readonly _ActivatedRoute = inject(ActivatedRoute);
  readonly _Router = inject(Router);

  hundelError(event: any) {
    event.target.src = './assets/photos/profile.jpg';
  }

  ngOnInit(): void {
    this._ActivatedRoute.paramMap.subscribe({
      next: (p) => {
        this.id.set(p.get('id'));
        this.name.set(p.get('name'));
      },
    });
  }
}
