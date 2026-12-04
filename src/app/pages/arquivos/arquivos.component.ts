import { AsyncPipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component } from '@angular/core';
import { BehaviorSubject, Observable, interval, startWith, switchMap, takeWhile } from 'rxjs';

import { ArquivoListagem } from '../../models/arquivo-listagem.model';
import { FiltroArquivos } from '../../models/filtro-arquivos.model';
import { Pagina } from '../../models/pagina.model';
import { StatusFila } from '../../models/status-fila.enum';
import { ArquivosService } from '../../services/arquivos.service';
import { FiltrosArquivosComponent } from './components/filtros-arquivos/filtros-arquivos.component';
import { PaginacaoComponent } from './components/paginacao/paginacao.component';
import { TabelaArquivosComponent } from './components/tabela-arquivos/tabela-arquivos.component';

@Component({
  selector: 'app-arquivos',
  standalone: true,
  imports: [AsyncPipe, FiltrosArquivosComponent, TabelaArquivosComponent, PaginacaoComponent],
  templateUrl: './arquivos.component.html',
  styleUrl: './arquivos.component.scss',
})
export class ArquivosComponent {
  readonly tiposAceitos = '.pdf,.txt,.png,.jpg,.jpeg,.bmp,.webp,.tif,.tiff';

  enviando = false;

  private readonly filtro$ = new BehaviorSubject<FiltroArquivos>({ pagina: 1, limite: 10 });

  private readonly intervaloDeAtualizacao = 5000;

  readonly resultado$: Observable<Pagina<ArquivoListagem>> = this.filtro$.pipe(
    switchMap((filtro) =>
      interval(this.intervaloDeAtualizacao).pipe(
        startWith(0),
        switchMap(() => this.arquivosService.listar(filtro)),
        takeWhile((resultado) => this.temArquivoEmAndamento(resultado), true),
      ),
    ),
  );

  constructor(private arquivosService: ArquivosService) {}

  buscar(termo: string): void {
    this.atualizarFiltro({ termo, pagina: 1 });
  }

  filtrarPorTipo(tipo: string): void {
    this.atualizarFiltro({ tipo, pagina: 1 });
  }

  mudarPagina(pagina: number): void {
    this.atualizarFiltro({ pagina });
  }

  enviarArquivo(campo: HTMLInputElement): void {
    const arquivo = campo.files?.[0];
    if (!arquivo) {
      return;
    }

    this.enviando = true;
    this.arquivosService.enviar(arquivo).subscribe({
      next: () => {
        this.enviando = false;
        campo.value = '';
        this.atualizarFiltro({ pagina: 1 });
      },
      error: (erro: HttpErrorResponse) => {
        this.enviando = false;
        campo.value = '';
        alert(`Não foi possível enviar o arquivo: ${erro.error?.message ?? erro.message}`);
      },
    });
  }

  excluirArquivo(arquivo: ArquivoListagem): void {
    if (!confirm(`Deseja excluir o arquivo "${arquivo.nome}"?`)) {
      return;
    }

    this.arquivosService.excluir(arquivo.id).subscribe({
      next: () => this.atualizarFiltro({}),
      error: (erro: HttpErrorResponse) =>
        alert(`Não foi possível excluir o arquivo: ${erro.error?.message ?? erro.message}`),
    });
  }

  private temArquivoEmAndamento(resultado: Pagina<ArquivoListagem>): boolean {
    return resultado.itens.some(
      (arquivo) =>
        arquivo.status === StatusFila.Pendente || arquivo.status === StatusFila.Processando,
    );
  }

  private atualizarFiltro(mudancas: Partial<FiltroArquivos>): void {
    this.filtro$.next({ ...this.filtro$.value, ...mudancas });
  }
}
