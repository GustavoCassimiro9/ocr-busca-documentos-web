import { StatusFila } from './status-fila.enum';

export interface RegistroFila {
  id: number;
  arquivoId: number;
  status: StatusFila;
  log: string | null;
  criadoEm: string;
}
