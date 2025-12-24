import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getAllUsers() {
    return this.http.get<any[]>(`${this.apiUrl}/admin/users`);
  }

  toggleUserStatus(userId: string) {
    return this.http.patch(
      `${this.apiUrl}/admin/users/${userId}/toggle`,
      {}
    );
  }
}
