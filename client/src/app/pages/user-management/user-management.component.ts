

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService } from '../../services/user.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-user-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-management.component.html',
  styleUrls: ['./user-management.component.css']
})
export class UserManagementComponent implements OnInit {

  users: any[] = [];
  filteredUsers: any[] = [];
  loading = true;

  // 🔍 Search & filter
  searchTerm: string = '';
  statusFilter: 'ALL' | 'ACTIVE' | 'BLOCKED' = 'ALL';

  // 📊 Summary
  totalUsers = 0;
  activeUsers = 0;
  blockedUsers = 0;

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.userService.getAllUsers().subscribe({
      next: (data) => {
        this.users = data;
        this.calculateSummary();
        this.applyFilters();
        this.loading = false;
      },
      error: (err: any) => {
        console.error('User fetch error', err);
        this.loading = false;
      }
    });
  }

  calculateSummary(): void {
    this.totalUsers = this.users.length;
    this.activeUsers = this.users.filter(u => u.isActive).length;
    this.blockedUsers = this.users.filter(u => !u.isActive).length;
  }

  applyFilters(): void {
    this.filteredUsers = this.users.filter(user => {
      const matchesSearch =
        user.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(this.searchTerm.toLowerCase());

      const matchesStatus =
        this.statusFilter === 'ALL' ||
        (this.statusFilter === 'ACTIVE' && user.isActive) ||
        (this.statusFilter === 'BLOCKED' && !user.isActive);

      return matchesSearch && matchesStatus;
    });
  }

  toggleStatus(userId: string): void {
    this.userService.toggleUserStatus(userId).subscribe({
      next: () => {
        this.loadUsers(); // refresh everything
      },
      error: (err: any) => {
        console.error('Toggle error', err);
      }
    });
  }
}
