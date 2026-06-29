import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderPrivateComponent } from '../../layouts/private/header/header.component';

@Component({
  selector: 'app-private',
  standalone: true,
  imports: [RouterOutlet, HeaderPrivateComponent],
  template: `
    <app-header-private></app-header-private>
    <div class="container-fluid">
      <router-outlet></router-outlet>
    </div>
  `
})
export class PrivateComponent {}