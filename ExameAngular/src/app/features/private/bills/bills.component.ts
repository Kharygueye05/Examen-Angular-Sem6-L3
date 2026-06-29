import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { BillingApiService } from '../../../core/services/billing-api.service';
import { SecurityService } from '../../../core/services/security.service';
import { Invoice } from '../../../core/models/invoice.model';
import { XofPipe } from '../../../shared/pipes/xof.pipe';

@Component({
  selector: 'app-bills',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, XofPipe],
  templateUrl: './bills.component.html',
  styleUrls: ['./bills.component.css']
})
export class BillsComponent implements OnInit {
  private billingApi = inject(BillingApiService);
  private securityService = inject(SecurityService);
  private fb = inject(FormBuilder);

  invoices = signal<Invoice[]>([]);
  isLoading = signal<boolean>(false);
  error = signal<string>('');
  successMessage = signal<string>('');
  selectedInvoices = signal<Set<number>>(new Set());
  walletCode = signal<string>('');

  filterForm: FormGroup;

  constructor() {
    this.filterForm = this.fb.group({
      provider: [''],
      startDate: [''],
      endDate: ['']
    });
  }

  ngOnInit(): void {
    const user = this.securityService.getCurrentUser();
    if (user && user.user.walletCode) {
      this.walletCode.set(user.user.walletCode);
      this.loadInvoices();
    } else {
      this.error.set('Aucun code wallet associé à cet utilisateur');
    }
  }

  loadInvoices(): void {
    this.isLoading.set(true);
    const provider = this.filterForm.value.provider || undefined;

    this.billingApi.getCurrentInvoices(this.walletCode(), provider).subscribe({
      next: (data) => {
        this.invoices.set(data || []);
        this.isLoading.set(false);
        this.selectedInvoices.set(new Set());
      },
      error: () => {
        this.error.set('Erreur lors du chargement des factures');
        this.isLoading.set(false);
      }
    });
  }

  onFilter(): void {
    this.loadInvoices();
  }

  toggleInvoice(id: number): void {
    const selected = new Set(this.selectedInvoices());
    if (selected.has(id)) {
      selected.delete(id);
    } else {
      selected.add(id);
    }
    this.selectedInvoices.set(selected);
  }

  toggleAll(event: any): void {
    if (event.target.checked) {
      const allIds = new Set(this.invoices().map(i => i.id));
      this.selectedInvoices.set(allIds);
    } else {
      this.selectedInvoices.set(new Set());
    }
  }

  isSelected(id: number): boolean {
    return this.selectedInvoices().has(id);
  }

  getTotalAmount(): number {
    let total = 0;
    for (const id of this.selectedInvoices()) {
      const invoice = this.invoices().find(i => i.id === id);
      if (invoice) total += invoice.amount;
    }
    return total;
  }

  paySelected(): void {
    if (this.selectedInvoices().size === 0) {
      this.error.set('Veuillez sélectionner au moins une facture');
      return;
    }

    this.isLoading.set(true);
    setTimeout(() => {
      this.successMessage.set('Paiement effectué avec succès !');
      this.isLoading.set(false);
      this.selectedInvoices.set(new Set());
      this.loadInvoices();
      setTimeout(() => this.successMessage.set(''), 3000);
    }, 1000);
  }
}