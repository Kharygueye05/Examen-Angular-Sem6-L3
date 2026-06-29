import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Wallet, WalletCreateRequest, WalletListResponse } from '../models/wallet.models';
import {  Transaction, TransferRequest } from '../models/transaction.model';

@Injectable({
  providedIn: 'root'
})
export class WalletApiService {
  private apiUrl = 'http://localhost:8082/api/wallets';

  constructor(private http: HttpClient) {}

  createWallet(data: WalletCreateRequest): Observable<Wallet> {
    return this.http.post<Wallet>(this.apiUrl, data);
  }

  getWallets(page: number = 0, size: number = 10): Observable<WalletListResponse> {
    return this.http.get<WalletListResponse>(`${this.apiUrl}?page=${page}&size=${size}`);
  }

  getWalletByPhone(phone: string): Observable<Wallet> {
    return this.http.get<Wallet>(`${this.apiUrl}/${phone}`);
  }

  getBalance(phone: string): Observable<number> {
    return this.http.get<number>(`${this.apiUrl}/${phone}/balance`);
  }

  deposit(walletId: number, amount: number): Observable<Transaction> {
    return this.http.post<Transaction>(`${this.apiUrl}/${walletId}/deposit`, { amount });
  }

  withdraw(phoneNumber: string, amount: number): Observable<Transaction> {
    return this.http.post<Transaction>(`${this.apiUrl}/withdraw`, { phoneNumber, amount });
  }

  transfer(data: TransferRequest): Observable<Transaction> {
    return this.http.post<Transaction>(`${this.apiUrl}/transfer`, data);
  }

  getTransactions(phone: string): Observable<Transaction[]> {
    return this.http.get<Transaction[]>(`${this.apiUrl}/${phone}/transactions`);
  }
}