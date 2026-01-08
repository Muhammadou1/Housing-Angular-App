import { Component, signal } from '@angular/core';
import { HomeComponent } from './component/home/home';
import { RouterLink, RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-root',
  imports: [HomeComponent, RouterOutlet, RouterLink],
   template: `
    <main>
    <a [routerLink]="['/']">
          <header class="brand-name">
        <img class="brand-logo" src="/assets/homeLogo.png" alt="logo" aria-hidden="true" />
      </header>
      </a>
      <section class="content">
        <router-outlet/>
      </section>
    </main>
  `,
  styleUrls: ['./app.css']
})
export class App {
  title = 'homes';
}
