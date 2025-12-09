import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { MenuTamanos } from './components/menu-tamanos/menu-tamanos';
import { OrderForm } from './components/order-form/order-form';
import { Login } from './components/login/login';
import { AdminDashboard } from './components/admin-dashboard/admin-dashboard';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'tamanos', component: MenuTamanos },
    { path: 'pedir', component: OrderForm },
    { path: 'login', component: Login },
    { path: 'admin', component: AdminDashboard },
    { path: '**', redirectTo: '' }
];