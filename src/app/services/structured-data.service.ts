import { DOCUMENT } from '@angular/common';
import { Inject, Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class StructuredDataService {
  constructor(@Inject(DOCUMENT) private readonly document: Document) {}

  set(entries: readonly Record<string, unknown>[]): void {
    this.clear();
    for (const entry of entries) {
      const script = this.document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-infosworld-structured-data', '');
      script.textContent = JSON.stringify(entry).replace(/<\/script/gi, '<\\/script');
      this.document.head.appendChild(script);
    }
  }

  clear(): void {
    this.document.head
      .querySelectorAll('script[data-infosworld-structured-data]')
      .forEach(script => script.remove());
  }
}
