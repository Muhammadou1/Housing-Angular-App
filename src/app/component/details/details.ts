import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HousingService } from '../../service/housing';
import { HousingLocationInfo } from '../../interface/housinglocation';


@Component({
  selector: 'app-detail',
  template: `
  <article>
    <img
        class="listing-photo"
        [src]="housingLocation?.photo"
        alt="Exterior photo of {{ housingLocation?.name }}"
        crossorigin
      />
  </article>
    <section class="listing-description">
        <h2 class="listing-heading">{{ housingLocation?.name }}</h2>
        <p class="listing-location">{{ housingLocation?.city }}, {{ housingLocation?.state }}</p>
      </section>
      <section class="listing-features">
        <h2 class="section-heading">About this housing location</h2>
        <ul>
          <li>Units available: {{ housingLocation?.availableUnits }}</li>
          <li>Does this location have wifi: {{ housingLocation?.wifi }}</li>
          <li>Does this location have laundry: {{ housingLocation?.laundry }}</li>
        </ul>
      </section>

  `,
  styleUrl : './details.css',
})
export class DetailComponent {
 route: ActivatedRoute = inject(ActivatedRoute);
//  housingLocationId = -1; 
 housingService = inject(HousingService);
housingLocation: HousingLocationInfo | undefined;

 constructor() {
  const housingLocationId = Number(this.route.snapshot.params['id']);
  this.housingLocation = this.housingService.getHousingLocationById(housingLocationId); 
}

}

