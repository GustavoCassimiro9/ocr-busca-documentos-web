import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink } from '@angular/router';

import { StatusBadgeComponent } from '../../../../core/components/status-badge/status-badge.component';
import { ArquivoListagem } from '../../../../models/arquivo-listagem.model';

@Component({
  selector: 'app-tabela-arquivos',
  standalone: true,
  imports: [RouterLink, StatusBadgeComponent],
  templateUrl: './tabela-arquivos.component.html',
  styleUrl: './tabela-arquivos.component.scss',
})
export class TabelaArquivosComponent {
  @Input() arquivos: ArquivoListagem[] = [];

  @Output() excluir = new EventEmitter<ArquivoListagem>();
}
