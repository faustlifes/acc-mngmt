import { Component } from '@angular/core';
import { Auth } from '../auth';
import { Router } from '@angular/router';

function parseJwt(token: string): any {
  try {
    return JSON.parse(atob(token.split('.')[1]));
  } catch {
    return null;
  }
}

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {
  username = '';

  constructor(private auth: Auth, private router: Router) {
    const token = this.auth.getToken();
    if (token) {
      const payload = parseJwt(token);
      this.username = payload?.username || '';
    }
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
