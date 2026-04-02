import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FinanceService } from '../../services/finance.service';
import { ChartCardComponent } from '../../components/chart-card/chart-card.component';
import { EurCurrencyPipe } from '../../pipes/currency.pipe';
import { Account, Transaction, Policy, MonthlyData } from '../../models/finance.models';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, ChartCardComponent, EurCurrencyPipe],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  totalBalance = 0;
  accounts: Account[] = [];
  recentTransactions: Transaction[] = [];
  policies: Policy[] = [];
  monthlyData: MonthlyData[] = [];
  loading = true;

  get activePolicies(): number {
    return this.policies.filter(p => p.status === 'active').length;
  }

  get monthlyIncome(): number {
    return this.monthlyData.length > 0 ? this.monthlyData[this.monthlyData.length - 1].income : 0;
  }

  get monthlyExpenses(): number {
    return this.monthlyData.length > 0 ? this.monthlyData[this.monthlyData.length - 1].expenses : 0;
  }

  constructor(private finance: FinanceService) {}

  ngOnInit(): void {
    this.finance.getTotalBalance().subscribe(b => this.totalBalance = b);
    this.finance.getAccounts().subscribe(a => this.accounts = a);
    this.finance.getRecentTransactions(6).subscribe(t => this.recentTransactions = t);
    this.finance.getPolicies().subscribe(p => this.policies = p);
    this.finance.getMonthlyData().subscribe(d => {
      this.monthlyData = d;
      this.loading = false;
    });
  }

  getAccountIcon(type: Account['type']): string {
    const icons: Record<string, string> = {
      checking: 'wallet', savings: 'piggy', investment: 'trending', credit: 'card'
    };
    return icons[type] || 'wallet';
  }
}
