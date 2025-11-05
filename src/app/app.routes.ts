import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Emprestimos } from './components/emprestimos/emprestimos';
import { Devolucoes } from './components/devolucoes/devolucoes';
import { Admin } from './components/admin/admin';
import { Login } from './components/login/login';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', component: Home }, // primeira tela
  { path: 'emprestimos', component: Emprestimos },
  { path: 'devolucoes', component: Devolucoes },
  { path: 'login', component: Login },
  { path: 'admin', component: Admin, canActivate: [authGuard] },
];
