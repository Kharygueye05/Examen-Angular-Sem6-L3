import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderPublicComponent } from '../../layouts/public/header/header.component';

@Component({
  selector: 'app-public',
  standalone: true,
  imports: [RouterOutlet, HeaderPublicComponent],
  template: `
    <app-header-public></app-header-public>
    <router-outlet></router-outlet>
  `
})
export class PublicComponent {}