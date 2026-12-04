import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { environment } from '../../environments/environment';
import { ArquivoDetalhe } from '../models/arquivo-detalhe.model';
import { ArquivoEnviado } from '../models/arquivo-enviado.model';
import { ArquivoListagem } from '../models/arquivo-listagem.model';
import { EstatisticaPagina } from '../models/estatistica-pagina.model';
import { EstatisticaTotal } from '../models/estatistica-total.model';
import { FiltroArquivos } from '../models/filtro-arquivos.model';
import { Pagina } from '../models/pagina.model';

@Injectable({ providedIn: 'root' })
export class ArquivosService {
  private readonly url = `${environment.apiUrl}/arquivos`;

  constructor(private http: HttpClient) {}

  listar(filtro: FiltroArquivos): Observable<Pagina<ArquivoListagem>> {
    let params = new HttpParams()
      .set('pagina', filtro.pagina)
      .set('limite', filtro.limite);

    if (filtro.tipo) {
      params = params.set('tipo', filtro.tipo);
    }

    if (filtro.termo) {
      params = params.set('termo', filtro.termo);
    }

    return this.http.get<Pagina<ArquivoListagem>>(this.url, { params });
  }

  buscarPorId(id: number): Observable<ArquivoDetalhe> {
    return this.http.get<ArquivoDetalhe>(`${this.url}/${id}`);
  }

  buscarEstatisticas(id: number): Observable<EstatisticaPagina[]> {
    return this.http.get<EstatisticaPagina[]>(`${this.url}/${id}/estatisticas`);
  }

  buscarEstatisticaTotal(id: number): Observable<EstatisticaTotal> {
    return this.http.get<EstatisticaTotal>(`${this.url}/${id}/estatisticas/total`);
  }

  urlArquivoOriginal(id: number): string {
    return `${this.url}/${id}/arquivo`;
  }

  enviar(arquivo: File): Observable<ArquivoEnviado> {
    const formulario = new FormData();
    formulario.append('arquivo', arquivo);

    return this.http.post<ArquivoEnviado>(this.url, formulario);
  }

  excluir(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
