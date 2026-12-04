import { Component, Input, OnChanges } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-visualizador-arquivo',
  standalone: true,
  imports: [],
  templateUrl: './visualizador-arquivo.component.html',
  styleUrl: './visualizador-arquivo.component.scss',
})
export class VisualizadorArquivoComponent implements OnChanges {
  @Input() url = '';
  @Input() mimeType = '';
  @Input() nome = '';

  urlSegura: SafeResourceUrl | null = null;

  constructor(private sanitizer: DomSanitizer) {}

  get ehImagem(): boolean {
    return this.mimeType.startsWith('image/');
  }

  ngOnChanges(): void {
    this.urlSegura = this.sanitizer.bypassSecurityTrustResourceUrl(this.url);
  }
}
