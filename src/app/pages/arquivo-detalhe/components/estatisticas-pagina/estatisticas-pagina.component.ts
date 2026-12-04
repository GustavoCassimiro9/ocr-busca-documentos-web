import { Component, EventEmitter, Input, Output } from '@angular/core';

import { DetalheArquivo } from '../../../../models/detalhe-arquivo.model';

@Component({
  selector: 'app-estatisticas-pagina',
  standalone: true,
  imports: [],
  templateUrl: './estatisticas-pagina.component.html',
  styleUrl: './estatisticas-pagina.component.scss',
})
export class EstatisticasPaginaComponent {
  @Input() paginas: DetalheArquivo[] = [];
  @Input() indiceAtual = 0;

  @Output() mudarPagina = new EventEmitter<number>();

  get paginaAtual(): DetalheArquivo | undefined {
    return this.paginas[this.indiceAtual];
  }

  anterior(): void {
    if (this.indiceAtual > 0) {
      this.mudarPagina.emit(this.indiceAtual - 1);
    }
  }

  proxima(): void {
    if (this.indiceAtual < this.paginas.length - 1) {
      this.mudarPagina.emit(this.indiceAtual + 1);
    }
  }
}
