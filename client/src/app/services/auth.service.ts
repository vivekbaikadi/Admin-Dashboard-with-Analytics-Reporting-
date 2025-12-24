

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = environment.apiUrl;

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  /* =======================
     AUTH API CALLS
  ======================== */

  // ADMIN LOGIN
  adminLogin(email: string, password: string) {
    return this.http.post<any>(`${this.apiUrl}/auth/admin/login`, {
      email,
      password
    });
  }

  // USER LOGIN
  userLogin(email: string, password: string) {
    return this.http.post<any>(`${this.apiUrl}/auth/user/login`, {
      email,
      password
    });
  }

  // USER SIGNUP
  userSignup(data: { name: string; email: string; password: string }) {
    return this.http.post<any>(`${this.apiUrl}/auth/user/signup`, data);
  }

  /* =======================
     TOKEN & SESSION HANDLING
     (SSO CORE)
  ======================== */

  saveAuth(token: string, user: any): void {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  logout(): void {
    localStorage.clear();
    this.router.navigate(['/']);
  }

  /* =======================
     🔐 SSO LOGIC
     Role derived from ONE token
  ======================== */

  /**
   * Decode JWT payload safely
   */
  private decodeToken(): any | null {
    const token = localStorage.getItem('token');
    if (!token) return null;

    try {
      const payload = token.split('.')[1];
      const decodedPayload = atob(payload.replace(/-/g, '+').replace(/_/g, '/'));
      return JSON.parse(decodedPayload);
    } catch (error) {
      console.error('Invalid token');
      return null;
    }
  }

  /**
   * Get role directly from JWT
   * (Single Sign-On proof)
   */
  getUserRoleFromToken(): string | null {
    const decoded = this.decodeToken();
    return decoded?.role || null;
  }

  /**
   * Role-based authorization using SSO token
   */
  isAdmin(): boolean {
    return this.getUserRoleFromToken() === 'ADMIN';
  }

  /**
   * Optional: expose userId from token
   */
  getUserIdFromToken(): string | null {
    const decoded = this.decodeToken();
    return decoded?.id || null;
  }
}
