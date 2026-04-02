import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

interface NavItem {
  label: string;
  icon: string;
  route: string;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss'
})
export class SidebarComponent {
  @Input() collapsed = false;
  @Output() toggleCollapse = new EventEmitter<void>();

  constructor(private auth: AuthService, private router: Router) {}

  navItems: NavItem[] = [
    { label: 'Dashboard', icon: 'grid', route: '/dashboard' },
    { label: 'Accounts', icon: 'wallet', route: '/accounts' },
    { label: 'Transactions', icon: 'repeat', route: '/transactions' },
    { label: 'Transfers', icon: 'send', route: '/transfers' },
    { label: 'Policies', icon: 'shield', route: '/policies' },
    { label: 'Claims', icon: 'file-text', route: '/claims' },
  ];

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
