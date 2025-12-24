import { Component, inject, signal, WritableSignal } from '@angular/core';
import { imageUrl } from '../../../core/environments/image.environment';
import { IDetails } from '../../../core/interfaces/idetails';
import { DetailsService } from '../../../core/services/details.service';
import { ActivatedRoute } from '@angular/router';
import { DatePipe, Location } from '@angular/common';

@Component({
  selector: 'app-allseasons',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './allseasons.component.html',
  styleUrl: './allseasons.component.css',
})
export class AllseasonsComponent {
  path = imageUrl;

  details: WritableSignal<IDetails> = signal({} as IDetails);

  readonly _DetailsService = inject(DetailsService);
  readonly _ActivatedRoute = inject(ActivatedRoute);
  readonly _Location = inject(Location);

  ngOnInit(): void {
    this._ActivatedRoute.paramMap.subscribe({
      next: (p) => {
        this._DetailsService.seriesDetails(p.get('id')).subscribe({
          next: (res) => {
            this.details.set(res);
          },
        });
      },
    });
  }

  hundelError(event: any) {
    event.target.src = './assets/photos/notfound.jpg';
  }
}
