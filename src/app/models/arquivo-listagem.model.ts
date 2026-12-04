import { StatusFila } from './status-fila.enum';

export interface ArquivoListagem {
  id: number;
  nome: string;
  tipo: string;
  status: StatusFila | null;
}
