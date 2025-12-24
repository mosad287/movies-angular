import {
  Component,
  computed,
  inject,
  input,
  InputSignal,
  signal,
  WritableSignal,
} from '@angular/core';
import { imageUrl } from '../../core/environments/image.environment';
import { Ivideos } from '../../core/interfaces/ivideos';
import { Ibackdrops } from '../../core/interfaces/ibackdrops';
import { Iposters } from '../../core/interfaces/iposters';
import { NgClass } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-media',
  standalone: true,
  imports: [NgClass],
  templateUrl: './media.component.html',
  styleUrl: './media.component.css',
})
export class MediaComponent {
  path = imageUrl;

  type: InputSignal<string> = input.required();
  videos: InputSignal<Ivideos[]> = input.required();
  backdrops: InputSignal<Ibackdrops[]> = input.required();
  posters: InputSignal<Iposters[]> = input.required();

  readonly _DomSanitizer = inject(DomSanitizer);

  activeTab: WritableSignal<string> = signal('VIDEOS');

  tabs = computed(() => [
    {
      name: 'VIDEOS',
      length: this.videos().length,
    },
    {
      name: 'BACKDROPS',
      length: this.backdrops().length,
    },
    {
      name: 'POSTERS',
      length: this.posters().length,
    },
  ]);

  getSafeUrl(key: string): SafeResourceUrl {
    return this._DomSanitizer.bypassSecurityTrustResourceUrl(
      'https://www.youtube.com/embed/' + key
    );
  }
}
