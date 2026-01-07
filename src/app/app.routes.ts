import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Dashboard } from './pages/dashboard/dashboard';


export const routes: Routes = [
  {
    path: '',
    component: Login,
    title: 'Home page',
  },
  { path: 'login', component: Login, title: 'Home page' },
  {
    path: 'dashboard',
    component: Dashboard,
    title: 'dashboard',
  },
];