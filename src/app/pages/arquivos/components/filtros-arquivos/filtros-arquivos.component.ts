import { Component, EventEmitter, Output } from '@angular/core';
import { Subject, debounceTime, distinctUntilChanged } from 'rxjs';

@Component({
  selector: 'app-filtros-arquivos',
  standalone: true,
  imports: [],
  templateUrl: './filtros-arquivos.component.html',
  styleUrl: './filtros-arquivos.component.scss',
})
export class FiltrosArquivosComponent {
  readonly tipos = ['pdf', 'png', 'jpg', 'txt'];

  private readonly textoDigitado$ = new Subject<string>();

  @Output() termoMudou = this.textoDigitado$.pipe(debounceTime(400), distinctUntilChanged());
  @Output() tipoMudou = new EventEmitter<string>();

  digitar(texto: string): void {
    this.textoDigitado$.next(texto.trim());
  }

  escolherTipo(tipo: string): void {
    this.tipoMudou.emit(tipo);
  }
}
