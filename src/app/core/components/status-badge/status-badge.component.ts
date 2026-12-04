import { Component, Input } from '@angular/core';

import { StatusFila } from '../../../models/status-fila.enum';

@Component({
  selector: 'app-status-badge',
  standalone: true,
  imports: [],
  templateUrl: './status-badge.component.html',
  styleUrl: './status-badge.component.scss',
})
export class StatusBadgeComponent {
  @Input() status: StatusFila | null = null;

  private readonly cores: Record<StatusFila, string> = {
    [StatusFila.Pendente]: 'bg-secondary',
    [StatusFila.Processando]: 'bg-primary',
    [StatusFila.Concluido]: 'bg-success',
    [StatusFila.Erro]: 'bg-danger',
  };

  private readonly nomes: Record<StatusFila, string> = {
    [StatusFila.Pendente]: 'Pendente',
    [StatusFila.Processando]: 'Processando',
    [StatusFila.Concluido]: 'Concluído',
    [StatusFila.Erro]: 'Erro',
  };

  get cor(): string {
    return this.status ? this.cores[this.status] : 'bg-light text-dark';
  }

  get nome(): string {
    return this.status ? this.nomes[this.status] : 'Sem status';
  }
}
