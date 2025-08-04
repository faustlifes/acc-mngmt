import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Home } from './home/home';
import { Settings } from './settings/settings';
import { AuthGuard } from './auth.guard';

export const routes: Routes = [
  { path: 'login', component: Login },
  { path: 'settings', component: Settings, canActivate: [AuthGuard] },
  { path: '', component: Home, canActivate: [AuthGuard] },
];
