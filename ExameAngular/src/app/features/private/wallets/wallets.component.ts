import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { WalletApiService } from '../../../core/services/wallet-api.service';
import { Wallet, WalletCreateRequest } from '../../../core/models/wallet.models';
import { XofPipe } from '../../../shared/pipes/xof.pipe';

@Component({
  selector: 'app-wallets',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, XofPipe],  
  templateUrl: './wallets.component.html',
  styleUrls: ['./wallets.component.css']
})
export class WalletsComponent implements OnInit {
  private walletApi = inject(WalletApiService);
  private fb = inject(FormBuilder);

  wallets = signal<Wallet[]>([]);
  isLoading = signal<boolean>(false);
  error = signal<string>('');
  successMessage = signal<string>('');
  showCreateForm = signal<boolean>(false);

  walletForm: FormGroup;

  constructor() {
    this.walletForm = this.fb.group({
      phoneNumber: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      initialBalance: [0, [Validators.required, Validators.min(0)]],
      code: ['', [Validators.required]],
      currency: ['XOF']
    });
  }

  ngOnInit(): void {
    this.loadWallets();
  }

  loadWallets(): void {
    this.isLoading.set(true);
    this.walletApi.getWallets(0, 20).subscribe({
      next: (response) => {
        this.wallets.set(response.content || []);
        this.isLoading.set(false);
      },
      error: () => {
        this.error.set('Erreur lors du chargement des portefeuilles');
        this.isLoading.set(false);
      }
    });
  }

  toggleForm(): void {
    this.showCreateForm.set(!this.showCreateForm());
    if (!this.showCreateForm()) {
      this.walletForm.reset({ currency: 'XOF', initialBalance: 0 });
      this.successMessage.set('');
    }
  }

  onSubmit(): void {
    if (this.walletForm.invalid) {
      this.walletForm.markAllAsTouched();
      return;
    }

    this.isLoading.set(true);
    const data: WalletCreateRequest = this.walletForm.value;

    this.walletApi.createWallet(data).subscribe({
      next: () => {
        this.successMessage.set('Portefeuille créé avec succès !');
        this.isLoading.set(false);
        this.walletForm.reset({ currency: 'XOF', initialBalance: 0 });
        this.loadWallets();
        setTimeout(() => this.successMessage.set(''), 3000);
      },
      error: () => {
        this.error.set('Erreur lors de la création du portefeuille');
        this.isLoading.set(false);
      }
    });
  }
}