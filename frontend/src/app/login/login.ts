import { Component } from '@angular/core';
import { Auth } from '../auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
  username = '';
  password = '';
  error = '';
  isRegisterMode = false;

  constructor(private auth: Auth, private router: Router) {}

  submit() {
    this.error = '';
    if (this.isRegisterMode) {
      this.auth.register(this.username, this.password).subscribe({
        next: () => {
          this.isRegisterMode = false;
          this.error = 'Registration successful. Please log in.';
        },
        error: err => {
          this.error = err.error?.message || 'Registration failed';
        }
      });
    } else {
      this.auth.login(this.username, this.password).subscribe({
        next: () => {
          this.router.navigate(['/']);
        },
        error: err => {
          this.error = err.error?.message || 'Login failed';
        }
      });
    }
  }

  toggleMode() {
    this.isRegisterMode = !this.isRegisterMode;
    this.error = '';
  }
}
