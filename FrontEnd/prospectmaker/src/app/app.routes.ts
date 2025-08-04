import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { LeftMenu } from './pages/left-menu/left-menu';
import { CreateProspect } from './pages/create-prospect/create-prospect';
import { SearchProspects } from './pages/search-prospects/search-prospects';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'left-menu', component: LeftMenu },
  { path: 'create-prospect', component: CreateProspect },
  { path: 'search-prospects', component: SearchProspects },
  { path: '**', redirectTo: 'login' }
];
