import { Component } from '@angular/core';
import { Auth } from '../auth';

@Component({
  selector: 'app-settings',
  standalone: true,
  templateUrl: './settings.html',
  styleUrl: './settings.scss'
})
export class Settings {
  user: any = {};
  oldPassword = '';
  newPassword = '';
  message = '';
  error = '';

  constructor(private auth: Auth) {
    this.auth.getUserInfo().subscribe({
      next: (user) => this.user = user,
      error: () => this.user = { username: 'Unknown' }
    });
  }

  changePassword() {
    this.message = '';
    this.error = '';
    this.auth.changePassword(this.oldPassword, this.newPassword).subscribe({
      next: (res) => {
        this.message = res.message;
        this.oldPassword = '';
        this.newPassword = '';
      },
      error: (err) => {
        this.error = err.error?.message || 'Password change failed';
      }
    });
  }
}
