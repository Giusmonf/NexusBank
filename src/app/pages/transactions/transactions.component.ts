import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FinanceService } from '../../services/finance.service';
import { EurCurrencyPipe } from '../../pipes/currency.pipe';
import { Transaction, Account } from '../../models/finance.models';

@Component({
  selector: 'app-transactions',
  standalone: true,
  imports: [CommonModule, FormsModule, EurCurrencyPipe],
  templateUrl: './transactions.component.html',
  styleUrl: './transactions.component.scss'
})
export class TransactionsComponent implements OnInit {
  allTransactions: Transaction[] = [];
  filteredTransactions: Transaction[] = [];
  accounts: Account[] = [];

  selectedAccount = '';
  selectedCategory = '';
  selectedType = '';
  searchQuery = '';

  categories: string[] = [];

  constructor(private finance: FinanceService) {}

  ngOnInit(): void {
    this.finance.getAccounts().subscribe(a => this.accounts = a);
    this.finance.getTransactions().subscribe(t => {
      this.allTransactions = t;
      this.categories = [...new Set(t.map(tx => tx.category))].sort();
      this.applyFilters();
    });
  }

  applyFilters(): void {
    this.filteredTransactions = this.allTransactions.filter(tx => {
      if (this.selectedAccount && tx.accountId !== this.selectedAccount) return false;
      if (this.selectedCategory && tx.category !== this.selectedCategory) return false;
      if (this.selectedType && tx.type !== this.selectedType) return false;
      if (this.searchQuery) {
        const q = this.searchQuery.toLowerCase();
        return tx.description.toLowerCase().includes(q) ||
               tx.counterparty.toLowerCase().includes(q);
      }
      return true;
    });
  }

  clearFilters(): void {
    this.selectedAccount = '';
    this.selectedCategory = '';
    this.selectedType = '';
    this.searchQuery = '';
    this.applyFilters();
  }

  get totalIncome(): number {
    return this.filteredTransactions
      .filter(t => t.type === 'credit')
      .reduce((s, t) => s + t.amount, 0);
  }

  get totalExpenses(): number {
    return this.filteredTransactions
      .filter(t => t.type === 'debit')
      .reduce((s, t) => s + t.amount, 0);
  }
}
