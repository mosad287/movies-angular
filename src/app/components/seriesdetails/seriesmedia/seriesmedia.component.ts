import { Component, inject, signal, WritableSignal } from '@angular/core';
import { Ivideos } from '../../../core/interfaces/ivideos';
import { Ibackdrops } from '../../../core/interfaces/ibackdrops';
import { Iposters } from '../../../core/interfaces/iposters';
import { ActivatedRoute } from '@angular/router';
import { MediaService } from '../../../core/services/media.service';
import { MediaComponent } from '../../../shared/media/media.component';

@Component({
  selector: 'app-seriesmedia',
  standalone: true,
  imports: [MediaComponent],
  templateUrl: './seriesmedia.component.html',
  styleUrl: './seriesmedia.component.css',
})
export class SeriesmediaComponent {
  loading: WritableSignal<boolean> = signal(false);
  videos: WritableSignal<Ivideos[]> = signal([]);
  backdrops: WritableSignal<Ibackdrops[]> = signal([]);
  posters: WritableSignal<Iposters[]> = signal([]);

  readonly _ActivatedRoute = inject(ActivatedRoute);
  readonly _MediaService = inject(MediaService);

  ngOnInit(): void {
    this._ActivatedRoute.paramMap.subscribe({
      next: (p) => {
        this.loading.set(true);
        this._MediaService.getSeriesVideos(p.get('id')).subscribe({
          next: (res) => {
            this.videos.set(res.results);
            this.loading.set(false);
          },
          error: () => this.loading.set(false),
        });

        this._MediaService.getSeriesImages(p.get('id')).subscribe({
          next: (res) => {
            this.backdrops.set(res.backdrops);
            this.posters.set(res.posters);
          },
        });
      },
    });
  }
}
