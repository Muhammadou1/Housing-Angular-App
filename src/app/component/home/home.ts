import { Component, inject} from '@angular/core';
import { HousingLocationComponent } from '../housing-location/housing-location';
import { HousingLocationInfo } from '../../interface/housinglocation';
import { HousingService } from '../../service/housing';

@Component({
  selector: 'app-home',
  imports: [HousingLocationComponent],
  template: `
    <section> 
      <form>
        <input type="text" placeholder="Filter by city" />
        <button class = "primary" type="submit">Search</button>
      </form>
    </section>
     <section class="results">
     @for(housingLocation of housingLocationList; track $index)
     {
    <app-housing-location [housingLocation]="housingLocation" />
     }
        
    </section>
  `,
  styleUrls: ['./home.css'],
})
export class HomeComponent {
  housingLocationList: HousingLocationInfo[] = [];

housingService: HousingService = inject(HousingService);

  constructor() {
    this.housingLocationList = this.housingService.getAllHousingLocations();
  }

}

