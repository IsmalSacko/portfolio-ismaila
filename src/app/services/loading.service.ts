import { Injectable, WritableSignal, signal } from '@angular/core';
import { Router, NavigationStart, NavigationEnd, NavigationCancel, NavigationError } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class LoadingService {
  private readonly _active: WritableSignal<boolean> = signal(false);
  private startTs: number | null = null;
  private minVisibleMs = 600; // 2s demandées pour une visibilité claire

  constructor(router: Router) {
    router.events.subscribe(evt => {
      if (evt instanceof NavigationStart) {
        this.startTs = performance.now();
        this._active.set(true);
      }
      if (evt instanceof NavigationEnd || evt instanceof NavigationCancel || evt instanceof NavigationError) {
        const now = performance.now();
        const elapsed = this.startTs ? now - this.startTs : this.minVisibleMs;
        const remaining = Math.max(this.minVisibleMs - elapsed, 0);
        setTimeout(() => this._active.set(false), remaining);
        this.startTs = null;
      }
    });
  }

  isActive() { return this._active.asReadonly(); }
  show() { this._active.set(true); }
  hide() { this._active.set(false); }
}
