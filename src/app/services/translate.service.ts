import { Injectable, computed, signal, inject } from '@angular/core';
import { TRANSLATIONS } from '../i18n/translations_fixed';
import { LanguageService } from './language.service';

@Injectable({ providedIn: 'root' })
export class TranslateService {
  private langService = inject(LanguageService);

  // helper to get current translations map
  private current = computed(() => TRANSLATIONS[this.langService.language()] || TRANSLATIONS['fr']);

  // instant lookup with optional interpolation args
  instant(key: string, params?: Record<string, string | number>) {
    const map = this.current();
    let val = map && map[key] ? map[key] : key;
    if (params) {
      Object.keys(params).forEach(k => {
        val = val.replace(new RegExp(`\\{${k}\\}`, 'g'), String(params[k]));
      });
    }
    return val;
  }
}
