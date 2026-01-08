import { Routes } from '@angular/router';
import { HomeComponent } from './component/home/home';
import { DetailComponent } from './component/details/details';


 const routeConfig: Routes = [
        {
            path: '',
            component: HomeComponent,
            title: 'Home',
        },
        {
            path: 'details/:id',
            component: DetailComponent,
            title: 'Home Details',
        },




 ];

export default routeConfig;