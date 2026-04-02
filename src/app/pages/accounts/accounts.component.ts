import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FinanceService } from '../../services/finance.service';
import { EurCurrencyPipe } from '../../pipes/currency.pipe';
import { Account } from '../../models/finance.models';

@Component({
  selector: 'app-accounts',
  standalone: true,
  imports: [CommonModule, EurCurrencyPipe],
  templateUrl: './accounts.component.html',
  styleUrl: './accounts.component.scss'
})
export class AccountsComponent implements OnInit {
  accounts: Account[] = [];
  selectedAccount: Account | null = null;

  constructor(private finance: FinanceService) {}

  ngOnInit(): void {
    this.finance.getAccounts().subscribe(a => this.accounts = a);
  }

  selectAccount(account: Account): void {
    this.selectedAccount = this.selectedAccount?.id === account.id ? null : account;
  }

  getTypeColor(type: Account['type']): string {
    const colors: Record<string, string> = {
      checking: 'blue', savings: 'green', investment: 'purple', credit: 'orange'
    };
    return colors[type] || 'blue';
  }
}
