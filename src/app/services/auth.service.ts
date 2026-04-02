import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { User } from '../models/finance.models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private currentUser = new BehaviorSubject<User | null>(null);
  currentUser$ = this.currentUser.asObservable();
  private token: string | null = null;

  private mockUser: User = {
    id: 'usr-001',
    firstName: 'Giuseppe',
    lastName: 'Monfregola',
    email: 'giuseppe.monfregola@email.com',
    avatar: '',
    role: 'Premium Client'
  };

  login(email: string, password: string): boolean {
    if (email && password) {
      // Simulate JWT token generation
      this.token = btoa(JSON.stringify({
        sub: this.mockUser.id,
        email: this.mockUser.email,
        iat: Date.now(),
        exp: Date.now() + 3600000
      }));
      this.currentUser.next(this.mockUser);
      return true;
    }
    return false;
  }

  logout(): void {
    this.token = null;
    this.currentUser.next(null);
  }

  isLoggedIn(): boolean {
    return this.currentUser.value !== null && this.token !== null;
  }

  getToken(): string | null {
    return this.token;
  }

  getUser(): User | null {
    return this.currentUser.value;
  }
}
