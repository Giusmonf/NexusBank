import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FinanceService } from '../../services/finance.service';
import { EurCurrencyPipe } from '../../pipes/currency.pipe';
import { Policy } from '../../models/finance.models';

@Component({
  selector: 'app-policies',
  standalone: true,
  imports: [CommonModule, EurCurrencyPipe],
  templateUrl: './policies.component.html',
  styleUrl: './policies.component.scss'
})
export class PoliciesComponent implements OnInit {
  policies: Policy[] = [];
  expandedId: string | null = null;

  constructor(private finance: FinanceService) {}

  ngOnInit(): void {
    this.finance.getPolicies().subscribe(p => this.policies = p);
  }

  toggleExpand(id: string): void {
    this.expandedId = this.expandedId === id ? null : id;
  }

  getTypeIcon(type: Policy['type']): string {
    const icons: Record<string, string> = {
      auto: 'car', health: 'heart', home: 'home', life: 'user', travel: 'globe'
    };
    return icons[type] || 'shield';
  }

  getTypeColor(type: Policy['type']): string {
    const colors: Record<string, string> = {
      auto: 'blue', health: 'green', home: 'orange', life: 'purple', travel: 'info'
    };
    return colors[type] || 'blue';
  }

  get totalMonthlyPremium(): number {
    return this.policies
      .filter(p => p.status === 'active')
      .reduce((sum, p) => {
        switch (p.premiumFrequency) {
          case 'monthly': return sum + p.premium;
          case 'quarterly': return sum + p.premium / 3;
          case 'annually': return sum + p.premium / 12;
          default: return sum;
        }
      }, 0);
  }
}
