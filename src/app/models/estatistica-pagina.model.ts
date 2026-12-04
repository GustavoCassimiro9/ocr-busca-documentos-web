import { PalavraFrequente } from './palavra-frequente.model';

export interface EstatisticaPagina {
  pagina: number;
  totalPalavras: number;
  totalLinhas: number;
  palavrasFrequentes: PalavraFrequente[];
}
