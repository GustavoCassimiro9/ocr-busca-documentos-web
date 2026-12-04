import { PalavraFrequente } from './palavra-frequente.model';

export interface EstatisticaTotal {
  totalPaginas: number;
  totalPalavras: number;
  totalLinhas: number;
  palavrasFrequentes: PalavraFrequente[];
}
