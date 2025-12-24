import {
  Component,
  HostListener,
  inject,
  signal,
  ViewChild,
  WritableSignal,
} from '@angular/core';
import { FlowbiteService } from '../../core/services/flowbite.service';
import { initFlowbite } from 'flowbite';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SearchService } from '../../core/services/search.service';
import { Isearch } from '../../core/interfaces/isearch';
import { imageUrl } from '../../core/environments/image.environment';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, NgClass, FormsModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {
  path = imageUrl;

  @ViewChild('searchBox') searchBox: any;

  readonly _FlowbiteService = inject(FlowbiteService);
  readonly _SearchService = inject(SearchService);
  readonly _Router = inject(Router);

  showResult: WritableSignal<boolean> = signal(false);
  searchDate: WritableSignal<Isearch[]> = signal([]);
  checkType: WritableSignal<string> = signal('movie');
  name: WritableSignal<string> = signal('');

  @HostListener('document:click', ['$event'])
  clickOutside(event: MouseEvent) {
    if (
      this.showResult() &&
      this.searchBox &&
      !this.searchBox.nativeElement.contains(event.target)
    ) {
      this.showResult.set(false);
    }
  }

  getSearch() {
    if (this.name().trim().length > 0) {
      this.showResult.set(true);
      if (this.checkType() === 'movie') {
        this._SearchService.getMovieSearch(this.name()).subscribe({
          next: (res) => {
            this.searchDate.set(res.results);
          },
        });
      } else {
        this._SearchService.getSeriesSearch(this.name()).subscribe({
          next: (res) => {
            this.searchDate.set(res.results);
          },
        });
      }
    } else {
      this.showResult.set(false);
    }
  }

  ngOnInit(): void {
    this._FlowbiteService.loadFlowbite((flowbite) => {
      initFlowbite();
    });
  }

  hundelNavigateToDetails(result: Isearch) {
    if (this.checkType() == 'movie') {
      this._Router.navigate(['movie', result.id, 'name', result.title]);
    } else {
      this._Router.navigate(['series', result.id, 'name', result.name]);
    }
    this.showResult.set(false);
    this.name.set('');
  }
}
