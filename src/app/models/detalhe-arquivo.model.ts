import { PalavraFrequente } from './palavra-frequente.model';

export interface DetalheArquivo {
  id: number;
  pagina: number;
  texto: string;
  textoNormalizado: string;
  totalPalavras: number;
  totalLinhas: number;
  palavrasFrequentes: PalavraFrequente[] | null;
}
