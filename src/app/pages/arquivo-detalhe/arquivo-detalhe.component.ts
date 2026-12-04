import { AsyncPipe } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Observable, switchMap, tap } from 'rxjs';

import { StatusBadgeComponent } from '../../core/components/status-badge/status-badge.component';
import { ArquivoDetalhe } from '../../models/arquivo-detalhe.model';
import { ArquivosService } from '../../services/arquivos.service';
import { EstatisticasPaginaComponent } from './components/estatisticas-pagina/estatisticas-pagina.component';
import { VisualizadorArquivoComponent } from './components/visualizador-arquivo/visualizador-arquivo.component';

@Component({
  selector: 'app-arquivo-detalhe',
  standalone: true,
  imports: [
    AsyncPipe,
    RouterLink,
    StatusBadgeComponent,
    VisualizadorArquivoComponent,
    EstatisticasPaginaComponent,
  ],
  templateUrl: './arquivo-detalhe.component.html',
  styleUrl: './arquivo-detalhe.component.scss',
})
export class ArquivoDetalheComponent {
  indicePagina = 0;

  readonly arquivo$: Observable<ArquivoDetalhe> = this.route.paramMap.pipe(
    tap(() => (this.indicePagina = 0)),
    switchMap((parametros) => this.arquivosService.buscarPorId(Number(parametros.get('id')))),
  );

  constructor(
    private route: ActivatedRoute,
    private arquivosService: ArquivosService,
  ) {}

  urlDoArquivo(id: number): string {
    return this.arquivosService.urlArquivoOriginal(id);
  }

  mudarPagina(indice: number): void {
    this.indicePagina = indice;
  }
}
