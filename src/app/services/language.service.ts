import { Injectable, signal, effect, inject, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export type Lang = 'fr' | 'en';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private platformId = inject(PLATFORM_ID);
  private isBrowser = isPlatformBrowser(this.platformId as Object);

  public language = signal<Lang>('fr');

  constructor(@Inject(PLATFORM_ID) _platformId: Object) {
    if (this.isBrowser) {
      const stored = (localStorage.getItem('lang') as Lang) || null;
      this.language.set(stored || 'fr');
    }

    effect(() => {
      if (this.isBrowser) {
        localStorage.setItem('lang', this.language());
        // set html lang attribute for accessibility
        document.documentElement.lang = this.language();
      }
    });
  }

  toggleLanguage() {
    this.language.update(l => (l === 'fr' ? 'en' : 'fr'));
  }

  setLanguage(l: Lang) {
    this.language.set(l);
  }
}
