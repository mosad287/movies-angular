import {
  Component,
  inject,
  OnInit,
  signal,
  WritableSignal,
} from '@angular/core';
import { PersonService } from '../../core/services/person.service';
import { Location } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import {
  IKnownFor,
  IpersonDetails,
  IpersonExternalIDs,
  IResult,
} from '../../core/interfaces/iperson';
import { imageUrl } from '../../core/environments/image.environment';

@Component({
  selector: 'app-person',
  standalone: true,
  imports: [],
  templateUrl: './person.component.html',
  styleUrl: './person.component.css',
})
export class PersonComponent implements OnInit {
  path = imageUrl;

  personDetails: WritableSignal<IpersonDetails> = signal({} as IpersonDetails);
  personExternalIDs: WritableSignal<IpersonExternalIDs> = signal(
    {} as IpersonExternalIDs
  );
  personKnownfor: WritableSignal<IKnownFor[][]> = signal([]);

  readonly _ActivatedRoute = inject(ActivatedRoute);
  readonly _Router = inject(Router);
  readonly _PersonService = inject(PersonService);
  readonly _Location = inject(Location);

  ngOnInit(): void {
    this._ActivatedRoute.paramMap.subscribe({
      next: (p) => {
        this._PersonService.getPersonDetails(p.get('id')).subscribe({
          next: (res) => {
            this.personDetails.set(res);
          },
        });

        this._PersonService.getPersonExternalIDs(p.get('id')).subscribe({
          next: (res) => {
            this.personExternalIDs.set(res);
          },
        });

        this._PersonService.getPersonKnownfor(p.get('name')).subscribe({
          next: (res) => {
            let knownfor = res.results.map((result: IResult) => {
              return result.known_for;
            });

            this.personKnownfor.set(knownfor);
          },
        });
      },
    });
  }

  hundelNavigate(item: IKnownFor) {
    if (item.media_type == 'movie') {
      this._Router.navigate(['/movie', item.id, 'name', item.title]);
    } else if (item.media_type == 'tv') {
      this._Router.navigate(['/series', item.id, 'name', item.name]);
    }
  }

  hundelError(event: any) {
    event.target.src = './assets/photos/notfound.jpg';
  }

  window(path: string) {
    window.location.href = path;
  }
}
