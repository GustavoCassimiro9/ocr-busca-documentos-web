import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-paginacao',
  standalone: true,
  imports: [],
  templateUrl: './paginacao.component.html',
  styleUrl: './paginacao.component.scss',
})
export class PaginacaoComponent {
  @Input() paginaAtual = 1;
  @Input() totalPaginas = 0;

  @Output() mudarPagina = new EventEmitter<number>();

  get paginas(): number[] {
    return Array.from({ length: this.totalPaginas }, (_, indice) => indice + 1);
  }

  irPara(pagina: number): void {
    if (pagina >= 1 && pagina <= this.totalPaginas && pagina !== this.paginaAtual) {
      this.mudarPagina.emit(pagina);
    }
  }
}
