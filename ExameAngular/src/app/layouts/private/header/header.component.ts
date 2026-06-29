import { Component, OnInit, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { SecurityService } from '../../../core/services/security.service';
import { UserLoginResponse } from '../../../core/models/user.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header-private',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderPrivateComponent implements OnInit {
  private securityService = inject(SecurityService);
  private router = inject(Router);
  
  currentUser!: UserLoginResponse;

  ngOnInit(): void {
    const user = this.securityService.getCurrentUser();
    if (user) {
      this.currentUser = user;
    }
  }

  logout(): void {
    this.securityService.logout();
    this.router.navigate(['/public/login']);
  }
}