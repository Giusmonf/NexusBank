import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Account, Transaction, Policy, Claim, MonthlyData, Transfer } from '../models/finance.models';

@Injectable({ providedIn: 'root' })
export class FinanceService {
  private readonly apiUrl = '/api';

  constructor(private http: HttpClient) {}

  getAccounts(): Observable<Account[]> {
    return this.http.get<Account[]>(`${this.apiUrl}/accounts`);
  }

  getAccountById(id: string): Observable<Account> {
    return this.http.get<Account>(`${this.apiUrl}/accounts/${id}`);
  }

  getTotalBalance(): Observable<number> {
    return this.http.get<{ total: number }>(`${this.apiUrl}/accounts/balance/total`).pipe(
      map(res => res.total)
    );
  }

  getTransactions(accountId?: string): Observable<Transaction[]> {
    let params = new HttpParams();
    if (accountId) {
      params = params.set('accountId', accountId);
    }
    return this.http.get<Transaction[]>(`${this.apiUrl}/transactions`, { params });
  }

  getRecentTransactions(count: number): Observable<Transaction[]> {
    const params = new HttpParams().set('limit', count.toString());
    return this.http.get<Transaction[]>(`${this.apiUrl}/transactions`, { params });
  }

  getPolicies(): Observable<Policy[]> {
    return this.http.get<Policy[]>(`${this.apiUrl}/policies`);
  }

  getClaims(): Observable<Claim[]> {
    return this.http.get<Claim[]>(`${this.apiUrl}/claims`);
  }

  getMonthlyData(): Observable<MonthlyData[]> {
    return this.http.get<MonthlyData[]>(`${this.apiUrl}/analytics/monthly`);
  }

  submitTransfer(transfer: Transfer): Observable<{ success: boolean; transactionId: string }> {
    return this.http.post<{ success: boolean; transactionId: string }>(
      `${this.apiUrl}/transfers`, transfer
    );
  }

  submitClaim(claim: Omit<Claim, 'id' | 'claimNumber' | 'dateSubmitted' | 'status' | 'documents'>): Observable<Claim> {
    return this.http.post<Claim>(`${this.apiUrl}/claims`, claim);
  }
}
