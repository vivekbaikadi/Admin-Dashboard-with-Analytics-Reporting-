import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-users-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './users-login.component.html',
  styleUrls: ['./users-login.component.css']
})
export class UsersLoginComponent {
  email = '';
  password = '';
  isAdmin = false;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private authService: AuthService,
    private router: Router
  ) {
    this.isAdmin = this.route.snapshot.queryParamMap.get('mode') === 'admin';
  }

  login() {
    if (this.isAdmin) {
      this.authService.adminLogin(this.email, this.password).subscribe({
        next: (res) => {
          this.authService.saveAuth(res.token, res.user);
          this.router.navigate(['/admin']);
        },
        error: (err: any) => {
          this.error = err?.error?.message || 'Admin login failed';
        }
      });
    } else {
      this.authService.userLogin(this.email, this.password).subscribe({
        next: (res) => {
          this.authService.saveAuth(res.token, res.user);
          alert('User logged in successfully');
          this.router.navigate(['/']);
        },
        error: (err: any) => {
          this.error = err?.error?.message || 'Login failed';
        }
      });
    }
  }
}
