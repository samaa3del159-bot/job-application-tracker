import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { I18nService } from '../../services/i18n.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  mode: 'login' | 'register' = 'login';
  username = '';
  password = '';
  confirmPassword = '';
  error = '';
  success = '';
  loading = false;

  constructor(
    private auth: AuthService,
    public i18n: I18nService,
    private router: Router
  ) {}

  switchMode(mode: 'login' | 'register'): void {
    this.mode = mode;
    this.error = '';
    this.success = '';
  }

  onSubmit(): void {
    this.error = '';
    this.success = '';

    if (this.mode === 'register') {
      if (this.password !== this.confirmPassword) {
        this.error = 'Passwords do not match.';
        return;
      }
      this.loading = true;
      this.auth.register(this.username.trim(), this.password).subscribe({
        next: () => {
          this.loading = false;
          this.success = 'Account created! You can now sign in.';
          this.mode = 'login';
          this.confirmPassword = '';
        },
        error: () => {
          this.loading = false;
          this.error = 'Could not create account. Username may already exist.';
        }
      });
      return;
    }

    this.loading = true;
    this.auth.login(this.username.trim(), this.password).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/applications']);
      },
      error: () => {
        this.loading = false;
        this.error = 'Invalid username or password, or backend is offline.';
      }
    });
  }
}