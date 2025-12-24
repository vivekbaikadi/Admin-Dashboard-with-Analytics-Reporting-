import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './admin-layout.component.html',
  styleUrls: ['./admin-layout.component.css']
})
export class AdminLayoutComponent {

  // Sidebar state (for mobile/tablet)
  isSidebarOpen = false;

  constructor(private authService: AuthService) {}

  // Toggle sidebar (menu button)
  toggleSidebar(): void {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  // Close sidebar (overlay or close button)
  closeSidebar(): void {
    this.isSidebarOpen = false;
  }

  // Logout action
  logout(): void {
    this.authService.logout();
  }
}

