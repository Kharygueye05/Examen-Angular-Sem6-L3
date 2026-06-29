import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Invoice } from '../models/invoice.model';

@Injectable({
  providedIn: 'root'
})
export class BillingApiService {
  private apiUrl = 'http://localhost:8082/api/wallets/external/factures';

  constructor(private http: HttpClient) {}

  getCurrentInvoices(walletCode: string, unite?: string): Observable<Invoice[]> {
    let url = `${this.apiUrl}/${walletCode}/current`;
    if (unite) {
      url += `?unite=${unite}`;
    }
    return this.http.get<Invoice[]>(url);
  }

  getInvoicesByPeriod(walletCode: string, debut: string, fin: string): Observable<Invoice[]> {
    return this.http.get<Invoice[]>(`${this.apiUrl}/${walletCode}/periode?debut=${debut}&fin=${fin}`);
  }
}