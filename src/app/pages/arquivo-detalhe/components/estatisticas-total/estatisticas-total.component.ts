import { Component, Input } from '@angular/core';

import { EstatisticaTotal } from '../../../../models/estatistica-total.model';

@Component({
  selector: 'app-estatisticas-total',
  standalone: true,
  imports: [],
  templateUrl: './estatisticas-total.component.html',
  styleUrl: './estatisticas-total.component.scss',
})
export class EstatisticasTotalComponent {
  @Input({ required: true }) estatistica!: EstatisticaTotal;
}
