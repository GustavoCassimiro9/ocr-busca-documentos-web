import { DetalheArquivo } from './detalhe-arquivo.model';
import { RegistroFila } from './registro-fila.model';

export interface ArquivoDetalhe {
  id: number;
  nome: string;
  mimeType: string;
  extensao: string;
  hash: string;
  caminho: string;
  detalhes: DetalheArquivo[];
  fila: RegistroFila | null;
  criadoEm: string;
  atualizadoEm: string;
}
