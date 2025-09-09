import { Routes } from '@angular/router';
import { PessoaListComponent } from './components/pessoa/pessoa-list/pessoa-list.component';
import { PessoaCreateComponent } from './components/pessoa/pessoa-create/pessoa-create.component';
import { PessoaEditComponent } from './components/pessoa/pessoa-edit/pessoa-edit.component';
import { PessoaDetailComponent } from './components/pessoa/pessoa-detail/pessoa-detail.component';

export const routes: Routes = [
  { path: 'pessoas', component: PessoaListComponent },
  { path: 'pessoas/novo', component: PessoaCreateComponent },
  { path: 'pessoas/:id', component: PessoaDetailComponent },
  { path: 'pessoas/:id/editar', component: PessoaEditComponent },
  { path: '', pathMatch: 'full', redirectTo: 'pessoas' },
  { path: '**', redirectTo: 'pessoas' },
];