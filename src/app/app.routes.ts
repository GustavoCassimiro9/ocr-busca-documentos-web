import { Routes } from '@angular/router';

import { ArquivoDetalheComponent } from './pages/arquivo-detalhe/arquivo-detalhe.component';
import { ArquivosComponent } from './pages/arquivos/arquivos.component';

export const routes: Routes = [
  { path: '', redirectTo: 'arquivos', pathMatch: 'full' },
  { path: 'arquivos', component: ArquivosComponent },
  { path: 'arquivos/:id', component: ArquivoDetalheComponent },
  { path: '**', redirectTo: 'arquivos' },
];
