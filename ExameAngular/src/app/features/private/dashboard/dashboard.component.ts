import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SecurityService } from '../../../core/services/security.service';
import { WalletApiService } from '../../../core/services/wallet-api.service';
import { XofPipe } from '../../../shared/pipes/xof.pipe';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, XofPipe],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  private securityService = inject(SecurityService);
  private walletApi = inject(WalletApiService);

  balance = signal<number>(0);
  phoneNumber = signal<string>('');
  isLoading = signal<boolean>(true);
  error = signal<string>('');

  ngOnInit(): void {
    const user = this.securityService.getCurrentUser();
    if (user && user.user.phoneNumber) {
      this.phoneNumber.set(user.user.phoneNumber);
      this.loadBalance();
    } else {
      this.error.set('Aucun numéro de téléphone associé à cet utilisateur');
      this.isLoading.set(false);
    }
  }

  loadBalance(): void {
    this.isLoading.set(true);
    this.walletApi.getBalance(this.phoneNumber()).subscribe({
      next: (data) => {
        this.balance.set(data);
        this.isLoading.set(false);
      },
      error: () => {
        this.error.set('Impossible de charger le solde');
        this.isLoading.set(false);
      }
    });
  }

  refreshBalance(): void {
    this.loadBalance();
  }
}