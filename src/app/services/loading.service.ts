import { Injectable, Signal, WritableSignal, signal } from '@angular/core';
import { NavigationCancel, NavigationEnd, NavigationError, NavigationStart, Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class LoadingService {
  private readonly _loading: WritableSignal<boolean> = signal(false);

  constructor(router: Router) {
    router.events.subscribe(evt => {
      if (evt instanceof NavigationStart) {
        this._loading.set(true);
      }
      if (evt instanceof NavigationEnd || evt instanceof NavigationCancel || evt instanceof NavigationError) {
        // Small timeout to allow the bar to complete animation smoothly
        setTimeout(() => this._loading.set(false), 120);
      }
    });
  }

  isLoading(): Signal<boolean> {
    return this._loading.asReadonly();
  }
}
