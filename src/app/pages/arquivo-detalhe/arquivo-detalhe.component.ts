import { AsyncPipe } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Observable, shareReplay, switchMap, tap } from 'rxjs';

import { StatusBadgeComponent } from '../../core/components/status-badge/status-badge.component';
import { AbaEstatistica } from '../../models/aba-estatistica.enum';
import { ArquivoDetalhe } from '../../models/arquivo-detalhe.model';
import { EstatisticaTotal } from '../../models/estatistica-total.model';
import { ArquivosService } from '../../services/arquivos.service';
import { EstatisticasPaginaComponent } from './components/estatisticas-pagina/estatisticas-pagina.component';
import { EstatisticasTotalComponent } from './components/estatisticas-total/estatisticas-total.component';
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
    EstatisticasTotalComponent,
  ],
  templateUrl: './arquivo-detalhe.component.html',
  styleUrl: './arquivo-detalhe.component.scss',
})
export class ArquivoDetalheComponent {
  readonly abas = AbaEstatistica;

  abaAtiva = AbaEstatistica.ArquivoInteiro;
  indicePagina = 0;

  readonly arquivo$: Observable<ArquivoDetalhe> = this.route.paramMap.pipe(
    tap(() => {
      this.indicePagina = 0;
      this.abaAtiva = AbaEstatistica.ArquivoInteiro;
    }),
    switchMap((parametros) => this.arquivosService.buscarPorId(Number(parametros.get('id')))),
  );

  readonly estatisticaTotal$: Observable<EstatisticaTotal> = this.route.paramMap.pipe(
    switchMap((parametros) =>
      this.arquivosService.buscarEstatisticaTotal(Number(parametros.get('id'))),
    ),
    shareReplay(1),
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
