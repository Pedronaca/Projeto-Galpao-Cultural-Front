import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly ADMIN_EMAIL = 'admin@galpao.com';
  private readonly ADMIN_PASSWORD = 'admin123';
  private readonly AUTH_KEY = 'admin_authenticated';

  constructor(private router: Router) {}

  login(email: string, senha: string): boolean {
    if (email === this.ADMIN_EMAIL && senha === this.ADMIN_PASSWORD) {
      localStorage.setItem(this.AUTH_KEY, 'true');
      return true;
    }
    return false;
  }

  logout(): void {
    localStorage.removeItem(this.AUTH_KEY);
    this.router.navigate(['/']);
  }

  isAuthenticated(): boolean {
    return localStorage.getItem(this.AUTH_KEY) === 'true';
  }
}

