import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { WalletApiService } from '../../../core/services/wallet-api.service';
import { Transaction, TransferRequest } from '../../../core/models/transaction.model';
import { SecurityService } from '../../../core/services/security.service';
import { XofPipe } from '../../../shared/pipes/xof.pipe';

@Component({
  selector: 'app-transactions',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, XofPipe],
  templateUrl: './transactions.component.html',
  styleUrls: ['./transactions.component.css']
})
export class TransactionsComponent implements OnInit {
  private walletApi = inject(WalletApiService);
  private securityService = inject(SecurityService);
  private fb = inject(FormBuilder);

  transactions = signal<Transaction[]>([]);
  isLoading = signal<boolean>(false);
  error = signal<string>('');
  successMessage = signal<string>('');
  showTransferForm = signal<boolean>(false);

  transferForm: FormGroup;
  phoneNumber = signal<string>('');

  constructor() {
    this.transferForm = this.fb.group({
      receiverPhone: ['', [Validators.required]],
      amount: [0, [Validators.required, Validators.min(1)]],
      description: ['']
    });
  }

  ngOnInit(): void {
    const user = this.securityService.getCurrentUser();
    if (user && user.user.phoneNumber) {
      this.phoneNumber.set(user.user.phoneNumber);
      this.loadTransactions();
    }
  }

  loadTransactions(): void {
    this.isLoading.set(true);
    this.walletApi.getTransactions(this.phoneNumber()).subscribe({
      next: (data) => {
        this.transactions.set(data || []);
        this.isLoading.set(false);
      },
      error: () => {
        this.error.set('Erreur lors du chargement des transactions');
        this.isLoading.set(false);
      }
    });
  }

  toggleTransfer(): void {
    this.showTransferForm.set(!this.showTransferForm());
    if (!this.showTransferForm()) {
      this.transferForm.reset();
      this.successMessage.set('');
    }
  }

  onTransfer(): void {
    if (this.transferForm.invalid) {
      this.transferForm.markAllAsTouched();
      return;
    }

    this.isLoading.set(true);
    const data: TransferRequest = {
      senderPhone: this.phoneNumber(),
      receiverPhone: this.transferForm.value.receiverPhone,
      amount: this.transferForm.value.amount
    };

    this.walletApi.transfer(data).subscribe({
      next: () => {
        this.successMessage.set('Transfert effectué avec succès !');
        this.isLoading.set(false);
        this.transferForm.reset();
        this.loadTransactions();
        setTimeout(() => this.successMessage.set(''), 3000);
      },
      error: (err) => {
        this.error.set(err.error?.message || 'Erreur lors du transfert');
        this.isLoading.set(false);
      }
    });
  }

  getTransactionTypeLabel(type: string): string {
    const labels: { [key: string]: string } = {
      'DEPOSIT': 'Dépôt',
      'WITHDRAWAL': 'Retrait',
      'TRANSFER': 'Transfert',
      'PAYMENT': 'Paiement'
    };
    return labels[type] || type;
  }

  getTransactionTypeClass(type: string): string {
    const classes: { [key: string]: string } = {
      'DEPOSIT': 'success',
      'WITHDRAWAL': 'danger',
      'TRANSFER': 'warning',
      'PAYMENT': 'info'
    };
    return classes[type] || 'secondary';
  }
}